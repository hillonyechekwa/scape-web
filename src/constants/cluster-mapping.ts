// ============================================================
// CLUSTER MAPPING + PHASE WEIGHTS
// ============================================================
// Maps the psychometric system's clusters (Doc1) to the career
// hierarchy's broad node IDs (Doc2), and defines how much each
// question phase contributes to the student's trait vector.
// ============================================================

import type {Cluster} from "@/types";

/**
 * Maps a psychometric cluster to the broad career node IDs it
 * should open up for matching.
 *
 * Key design decisions:
 * - STEM opens Health & Medical as well — analytical/technical
 *   traits strongly predict success in clinical science tracks.
 * - Humanities opens both Health & Medical AND Creative Arts —
 *   empathy and social traits fit both clusters.
 * - Management opens Business & Finance exclusively.
 *
 * Using the top-2 clusters (not just the dominant one) ensures
 * boundary students are never hard-excluded from adjacent fields.
 */
export const CLUSTER_TO_BROAD_NODES: Record<Cluster, string[]> = {
  STEM:        ['broad_001', 'broad_002'], // STEM + Health & Medical Sciences
  Humanities:  ['broad_002', 'broad_003'], // Health & Medical Sciences + Creative Arts & Design
  Management:  ['broad_004'],              // Business & Finance
};

/**
 * How many broad node IDs to unlock when using the top-N clusters.
 * In practice this merges and deduplicates broad node lists from
 * the top 2 scoring clusters.
 */
export const TOP_N_CLUSTERS = 2;

/**
 * Phase importance weights — applied during score accumulation
 * before normalization.
 *
 * Deterministic questions are deliberately scored higher because:
 * - They use isolated single-cluster options (no ambiguity)
 * - They are shown precisely because clusters were too close to call
 * - Their responses carry more discriminative signal
 */
export const PHASE_WEIGHTS: Record<string, number> = {
  general:          1.0,
  deterministic_L1: 1.8,  // Highest — sharpest binary split
  deterministic_L2: 1.4,  // Still elevated — "last chance" round
  clustered:        1.2,  // Slightly elevated — within-cluster refinement
};

/**
 * Threshold proximity bands for soft penalty application.
 * Instead of hard threshold gates, scores near the threshold receive
 * a penalty multiplier that degrades the similarity score.
 *
 * Students are never fully excluded — they receive a lower rank and
 * a "near-miss" flag with the transferable skills overlay.
 */
export const THRESHOLD_BANDS = [
  { maxGap: 0,   status: 'met'       as const, penalty: 1.00 },
  { maxGap: 5,   status: 'near-miss' as const, penalty: 0.90 },
  { maxGap: 10,  status: 'near-miss' as const, penalty: 0.75 },
  { maxGap: 20,  status: 'gap'       as const, penalty: 0.50 },
  { maxGap: 999, status: 'gap'       as const, penalty: 0.25 },
];

/**
 * Minimum similarity score (0–1) below which a career is excluded
 * from results entirely, regardless of threshold status.
 * Prevents clearly irrelevant careers from cluttering output.
 */
export const MIN_SIMILARITY_THRESHOLD = 0.15;

/**
 * Maximum number of career recommendations to return.
 */
export const MAX_RECOMMENDATIONS = 10;