// ============================================================
// CAREER SUGGESTION ENGINE — MAIN ORCHESTRATOR
// ============================================================
// This is the single public entry point. It runs the full
// preprocessing → normalization → matching → output pipeline.
//
// Usage:
//   import { runCareerSuggestionEngine } from './careerSuggestionEngine';
//
//   const result = runCareerSuggestionEngine({ session, guidance });
//   // result: SuggestionResult
// ============================================================

import type {
  StudentSession,
  CareerGuidanceSystem,
  SuggestionResult,
  Cluster,
} from '@/types';
import { normalizeStudentSession, rankClusters } from '@/utils/normalization';
import { runMatchingEngine } from './matching-engine';

export interface EngineInput {
  session: StudentSession;
  guidance: CareerGuidanceSystem;
}

export function runCareerSuggestionEngine(input: EngineInput): SuggestionResult {
  const { session, guidance } = input;

  // ── PHASE A: Normalize & Build Trait Vector ──────────────────
  const { doc2TraitVector, clusterScores, debug } = normalizeStudentSession(session);

  // ── PHASE B: Determine Dominant Cluster ─────────────────────
  const rankedClusters = rankClusters(clusterScores);
  const dominantCluster = rankedClusters[0].cluster as Cluster;

  // ── PHASE C: Run Matching Engine ─────────────────────────────
  const { recommendations, unusedTraits } = runMatchingEngine({
    session,
    studentVector: doc2TraitVector,
    clusterScores,
    guidance,
  });

  return {
    studentId: session.studentId,
    dominantCluster,
    clusterScores,
    recommendations,
    unusedTraits,
  };
}

// Re-export types consumers will need
export type { SuggestionResult, CareerRecommendation } from '@/types';