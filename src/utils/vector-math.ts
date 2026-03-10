// ============================================================
// VECTOR MATH UTILITIES
// ============================================================
// Weighted cosine similarity between student trait vector
// and career node trait vector.
//
// Why cosine over Euclidean:
//   - Measures directional alignment (profile shape), not magnitude diff
//   - A student with moderate scores across the right traits scores
//     better than one with high scores across wrong traits
//   - Handles the correlated-trait problem more gracefully
// ============================================================

import type { TraitVector, CareerNode, ThresholdStatus, UnmeasuredTrait } from '../types';
import { isMeasurable } from '../constants/trait-bridge';
import { THRESHOLD_BANDS } from '../constants/cluster-mapping';

// ─── COSINE SIMILARITY ───────────────────────────────────────

/**
 * Weighted cosine similarity between a student vector (S) and career vector (C).
 *
 * Formula:
 *   sim(S, C) = Σ(S_i * C_i) / (||S|| * ||C||)
 *
 * The career trait weights (1–10) are embedded directly in the career vector —
 * high-weight traits naturally dominate the dot product without needing a
 * separate global weight dimension.
 *
 * Unmeasured traits (those in C but not in S) contribute 0 to the numerator
 * but their weight still contributes to ||C||, which appropriately penalizes
 * careers that rely heavily on unmeasured traits.
 *
 * Returns a value in [0, 1].
 */
export function weightedCosineSimilarity(
  studentVector: TraitVector,
  careerNode: CareerNode
): number {
  let dotProduct = 0;
  let studentMagnitudeSq = 0;
  let careerMagnitudeSq = 0;

  // Build the career vector as a map for O(1) lookups
  const careerVector = new Map<string, number>(
    careerNode.associatedTraits.map(({ trait, weight }) => [trait, weight])
  );

  // Compute dot product over the union of both vectors
  const allTraits = new Set([
    ...studentVector.keys(),
    ...careerVector.keys(),
  ]);

  for (const trait of allTraits) {
    const s = studentVector.get(trait) ?? 0;
    const c = careerVector.get(trait) ?? 0;
    dotProduct += s * c;
    studentMagnitudeSq += s * s;
    careerMagnitudeSq += c * c;
  }

  const magnitude = Math.sqrt(studentMagnitudeSq) * Math.sqrt(careerMagnitudeSq);

  if (magnitude === 0) return 0;

  return dotProduct / magnitude;
}

// ─── AGGREGATE SCORE ─────────────────────────────────────────

/**
 * Compute an aggregate score (0–100) for the student against a career node.
 * This is the value compared against minimumScoreThreshold.
 *
 * We compute a weighted average of the student's scores on the traits
 * that the career node cares about, weighted by the career trait weights.
 * Unmeasured traits contribute 0.
 *
 * Formula:
 *   aggregate = Σ(S_i * w_i) / Σ(w_i) * 10
 *
 * This gives a score in 0–100 because S_i ∈ [0,10] and the weights cancel.
 */
export function computeAggregateScore(
  studentVector: TraitVector,
  careerNode: CareerNode
): number {
  let weightedSum = 0;
  let totalWeight = 0;

  for (const { trait, weight } of careerNode.associatedTraits) {
    const studentScore = studentVector.get(trait) ?? 0;
    weightedSum += studentScore * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return 0;

  // S_i is in 0–10, weight is in 1–10, so result is in 0–10, scale to 0–100
  return Math.min(100, (weightedSum / totalWeight) * 10);
}

// ─── THRESHOLD STATUS ────────────────────────────────────────

/**
 * Determine threshold status and compute the soft penalty multiplier.
 * Never hard-excludes a student — instead penalizes the similarity score.
 */
export function computeThresholdStatus(
  aggregateScore: number,
  careerNode: CareerNode
): ThresholdStatus {
  const required = careerNode.minimumScoreThreshold ?? null;

  if (required === null) {
    return {
      required: null,
      actual: aggregateScore,
      status: 'no-threshold',
      softPenalty: 1.0,
    };
  }

  const gap = required - aggregateScore; // Positive means below threshold

  if (gap <= 0) {
    return {
      required,
      actual: aggregateScore,
      status: 'met',
      softPenalty: 1.0,
    };
  }

  // Find the matching penalty band
  const band = THRESHOLD_BANDS.find((b) => gap <= b.maxGap);
  const { status, penalty } = band ?? { status: 'gap' as const, penalty: 0.30 };

  return {
    required,
    actual: aggregateScore,
    status,
    softPenalty: penalty,
  };
}

// ─── UNMEASURED TRAITS ───────────────────────────────────────

/**
 * Identify traits that the career node requires but the psychometric
 * instrument cannot measure. These are surfaced as warnings so the
 * student understands the recommendation is partial.
 */
export function detectUnmeasuredTraits(
  careerNode: CareerNode
): UnmeasuredTrait[] {
  const unmeasured: UnmeasuredTrait[] = [];

  for (const { trait, weight } of careerNode.associatedTraits) {
    if (!isMeasurable(trait)) {
      unmeasured.push({
        trait,
        weight,
        reason: `"${trait}" is required by ${careerNode.name} (weight: ${weight}/10) but is not assessed by the current psychometric instrument.`,
      });
    }
  }

  return unmeasured;
}

// ─── SUBJECT GAP DETECTION ───────────────────────────────────

import type { SubjectGap } from '../types';

/**
 * Cross-reference the career node's relevantSubjects against the
 * student's studied subjects. Gaps are surfaced as "Learning Path Gaps"
 * rather than disqualifiers.
 */
export function detectSubjectGaps(
  studiedSubjects: string[],
  careerNode: CareerNode
): SubjectGap[] {
  const studied = new Set(studiedSubjects.map((s) => s.toLowerCase()));
  const gaps: SubjectGap[] = [];

  for (const subject of careerNode.relevantSubjects ?? []) {
    if (!studied.has(subject.toLowerCase())) {
      gaps.push({ subject, requiredBy: careerNode.name });
    }
  }

  return gaps;
}