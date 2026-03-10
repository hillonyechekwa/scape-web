// ============================================================
// MATCHING ENGINE
// ============================================================
// Traverses the career node tree and produces a ranked list of
// CareerRecommendation objects for a given student session.
//
// Flow:
//   1. Determine eligible broad nodes from top-N cluster scores
//   2. Traverse tree depth-first: broad → field → specialization
//   3. Only score specializations (leaf nodes) — broad/field nodes
//      serve as filters, not recommendations
//   4. Apply soft threshold penalty
//   5. Apply transferable skills overlay for near-miss specializations
//   6. Filter below minimum similarity floor
//   7. Sort by adjusted similarity score
// ============================================================

import type {
  StudentSession,
  CareerNode,
  CareerGuidanceSystem,
  CareerRecommendation,
  TraitVector,
  Cluster,
  ClusterScores,
} from '@/types';
import {
  CLUSTER_TO_BROAD_NODES,
  TOP_N_CLUSTERS,
  MIN_SIMILARITY_THRESHOLD,
  MAX_RECOMMENDATIONS,
} from '@/constants/cluster-mapping';
import {
  weightedCosineSimilarity,
  computeAggregateScore,
  computeThresholdStatus,
  detectUnmeasuredTraits,
  detectSubjectGaps,
} from '@/utils/vector-math';
import { rankClusters } from '@/utils/normalization';

// ─── BROAD NODE ELIGIBILITY ──────────────────────────────────

/**
 * Determine which broad node IDs are eligible for this student
 * based on their top-N cluster scores.
 */
function getEligibleBroadNodeIds(
  clusterScores: ClusterScores
): Set<string> {
  const ranked = rankClusters(clusterScores);
  const topClusters = ranked.slice(0, TOP_N_CLUSTERS);

  const eligibleIds = new Set<string>();
  for (const { cluster } of topClusters) {
    const nodeIds = CLUSTER_TO_BROAD_NODES[cluster as Cluster] ?? [];
    for (const id of nodeIds) {
      eligibleIds.add(id);
    }
  }
  return eligibleIds;
}

// ─── TREE TRAVERSAL ──────────────────────────────────────────

/**
 * Recursively collect all specialization nodes from a list of root nodes.
 * Only includes nodes whose broad ancestor is in the eligible set.
 */
function collectSpecializations(
  nodes: CareerNode[],
  eligibleBroadIds: Set<string>,
  currentBroadId: string | null = null
): Array<{ node: CareerNode; broadAncestorId: string }> {
  const results: Array<{ node: CareerNode; broadAncestorId: string }> = [];

  for (const node of nodes) {
    const broadId = node.level === 'broad' ? node._id : currentBroadId;

    // Skip this entire subtree if the broad ancestor isn't eligible
    if (node.level === 'broad' && !eligibleBroadIds.has(node._id)) {
      continue;
    }

    if (node.level === 'specialization') {
      results.push({ node, broadAncestorId: broadId! });
    }

    if (node.children && node.children.length > 0) {
      results.push(
        ...collectSpecializations(node.children, eligibleBroadIds, broadId)
      );
    }
  }

  return results;
}

// ─── TRANSFERABLE SKILLS OVERLAY ─────────────────────────────

/**
 * For each near-miss specialization, check if any recommended
 * specialization links to it via the transferableSkillsMap.
 * If so, promote it as a 'transferable' type recommendation.
 */
function applyTransferableSkillsOverlay(
  recommendations: CareerRecommendation[],
  guidance: CareerGuidanceSystem
): CareerRecommendation[] {
  const primaryIds = new Set(
    recommendations
      .filter((r) => r.type === 'primary')
      .map((r) => r.careerNode._id)
  );

  const transferableResults: CareerRecommendation[] = [];

  for (const rec of recommendations) {
    if (rec.type !== 'primary') continue;

    // Check if this primary specialization has any transferable targets
    const transferEntries = guidance.transferableSkillsMap.filter(
      (entry) => entry.fromSpecialization === rec.careerNode._id
    );

    for (const entry of transferEntries) {
      for (const targetId of entry.toSpecializations) {
        // Don't re-add if already a primary recommendation
        if (primaryIds.has(targetId)) continue;

        // Find the target career node in the tree
        const targetNode = findNodeById(guidance.careerNodes, targetId);
        if (!targetNode) continue;

        // Compute scores for the transferable career (similarity used for ordering)
        void weightedCosineSimilarity(
          rec.careerNode.associatedTraits.reduce(
            (vec: TraitVector, { trait, weight }: { trait: string; weight: number }) => {
              vec.set(trait, weight); return vec;
            },
            new Map<string, number>()
          ),
          targetNode
        );

        // Only add if not already in transferable results
        const alreadyAdded = transferableResults.some(
          (r) => r.careerNode._id === targetId
        );
        if (!alreadyAdded) {
          transferableResults.push({
            careerNode: targetNode,
            similarityScore: rec.similarityScore * 0.9,
            adjustedSimilarityScore: rec.adjustedSimilarityScore * 0.9,
            aggregateScore: rec.aggregateScore * 0.85,
            type: 'transferable',
            thresholdStatus: computeThresholdStatus(rec.aggregateScore * 0.85, targetNode),
            unmeasuredTraits: detectUnmeasuredTraits(targetNode),
            subjectGaps: [],
            transferableFrom: {
              careerName: rec.careerNode.name,
              sharedTraits: entry.sharedTraits,
              rationale: entry.rationale,
            },
          });
        }
      }
    }
  }

  return transferableResults;
}

/**
 * Depth-first search for a node by ID across the entire tree.
 */
function findNodeById(
  nodes: CareerNode[],
  id: string
): CareerNode | null {
  for (const node of nodes) {
    if (node._id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

// ─── UNUSED TRAIT DETECTION ──────────────────────────────────

/**
 * Identify Doc2 traits the student scored well on that aren't
 * referenced by any of their top recommendations.
 * Useful UX signal — "you have strong X but no career we suggested uses it."
 */
function detectUnusedTraits(
  studentVector: TraitVector,
  recommendations: CareerRecommendation[]
): string[] {
  const usedTraits = new Set<string>();
  for (const rec of recommendations) {
    for (const { trait } of rec.careerNode.associatedTraits) {
      usedTraits.add(trait);
    }
  }

  const unused: string[] = [];
  for (const [trait, score] of studentVector) {
    if (score >= 6 && !usedTraits.has(trait)) {
      unused.push(trait);
    }
  }
  return unused;
}

// ─── MAIN MATCHING FUNCTION ──────────────────────────────────

export interface MatchingInput {
  session: StudentSession;
  studentVector: TraitVector;
  clusterScores: ClusterScores;
  guidance: CareerGuidanceSystem;
}

export function runMatchingEngine(input: MatchingInput): {
  recommendations: CareerRecommendation[];
  unusedTraits: string[];
} {
  const { session, studentVector, clusterScores, guidance } = input;

  // 1. Determine eligible broad nodes
  const eligibleBroadIds = getEligibleBroadNodeIds(clusterScores);

  // 2. Collect all specialization nodes within eligible branches
  const specializations = collectSpecializations(
    guidance.careerNodes,
    eligibleBroadIds
  );

  // 3. Score each specialization
  const primaryRecommendations: CareerRecommendation[] = [];

  for (const { node } of specializations) {
    const similarity = weightedCosineSimilarity(studentVector, node);

    // Early exit below similarity floor — don't even compute threshold
    if (similarity < MIN_SIMILARITY_THRESHOLD) continue;

    const aggregateScore = computeAggregateScore(studentVector, node);
    const thresholdStatus = computeThresholdStatus(aggregateScore, node);
    const unmeasuredTraits = detectUnmeasuredTraits(node);
    const subjectGaps = detectSubjectGaps(session.studiedSubjects, node);

    // Apply soft penalty to similarity score for ranking purposes
    const adjustedSimilarity = similarity * thresholdStatus.softPenalty;

    primaryRecommendations.push({
      careerNode: node,
      similarityScore: similarity,
      adjustedSimilarityScore: adjustedSimilarity,
      aggregateScore,
      type: 'primary',
      thresholdStatus,
      unmeasuredTraits,
      subjectGaps,
    });
  }

  // 4. Sort by adjusted similarity score descending
  primaryRecommendations.sort((a, b) => b.adjustedSimilarityScore - a.adjustedSimilarityScore);

  // 5. Apply transferable skills overlay (adds 'transferable' type entries)
  const transferableRecommendations = applyTransferableSkillsOverlay(
    primaryRecommendations,
    guidance
  );

  // Update subject gaps for transferable recommendations now that we have
  // the actual student session
  for (const rec of transferableRecommendations) {
    rec.subjectGaps = detectSubjectGaps(session.studiedSubjects, rec.careerNode);
  }

  // 6. Merge, deduplicate, and limit
  const allRecommendations = [
    ...primaryRecommendations,
    ...transferableRecommendations,
  ]
    .reduce<CareerRecommendation[]>((acc, rec) => {
      const exists = acc.some((r) => r.careerNode._id === rec.careerNode._id);
      if (!exists) acc.push(rec);
      return acc;
    }, [])
    .sort((a, b) => b.adjustedSimilarityScore - a.adjustedSimilarityScore)
    .slice(0, MAX_RECOMMENDATIONS);

  // 7. Detect unused high-scoring traits
  const unusedTraits = detectUnusedTraits(studentVector, allRecommendations);

  return { recommendations: allRecommendations, unusedTraits };
}