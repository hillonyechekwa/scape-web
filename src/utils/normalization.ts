// ============================================================
// NORMALIZATION UTILITIES
// ============================================================
// The adaptive system shows different questions to different students,
// meaning a student's theoretical maximum for any given trait is NOT
// a fixed global constant. It depends entirely on which questions
// were surfaced to them during their session.
//
// This module computes normalization on a per-student, per-session
// basis. The output is a trait vector in Doc2 namespace scaled 0–10.
// ============================================================

import type {
  StudentSession,
  AnsweredQuestion,
  TraitVector,
  ClusterScores,
} from '../types';
import { doc1ToDoc2Map } from '@/constants/trait-bridge';
import { PHASE_WEIGHTS } from '@/constants/cluster-mapping';

// ─── STEP 1: ACCUMULATE RAW SCORES ──────────────────────────

/**
 * Accumulate raw Doc1 trait scores from the student's answered questions,
 * weighted by phase importance.
 *
 * Returns: { [doc1TraitName]: weightedScore }
 */
function accumulateRawDoc1Scores(
  answeredQuestions: AnsweredQuestion[]
): Map<string, number> {
  const rawScores = new Map<string, number>();

  for (const { categorisedQuestion, selectedOptionIndex } of answeredQuestions) {
    const phase = categorisedQuestion.phase;
    const phaseWeight = PHASE_WEIGHTS[phase] ?? 1.0;
    const selectedOption = categorisedQuestion.question.options[selectedOptionIndex];

    if (!selectedOption) continue;

    for (const traitScore of selectedOption.traitScores) {
      const key = traitScore.trait;
      const current = rawScores.get(key) ?? 0;
      rawScores.set(key, current + traitScore.value * phaseWeight);
    }
  }

  return rawScores;
}

// ─── STEP 2: COMPUTE THEORETICAL MAXIMUMS ───────────────────

/**
 * For each question the student answered, find the maximum possible
 * score for each trait across ALL options in that question (not just
 * the one they chose). This gives us the ceiling for normalization.
 *
 * This must be computed per-student because the adaptive system
 * shows different question sets to different students.
 *
 * Returns: { [doc1TraitName]: theoreticalMax }
 */
function computeTheoreticalMaxima(
  answeredQuestions: AnsweredQuestion[]
): Map<string, number> {
  const maxima = new Map<string, number>();

  for (const { categorisedQuestion } of answeredQuestions) {
    const phase = categorisedQuestion.phase;
    const phaseWeight = PHASE_WEIGHTS[phase] ?? 1.0;
    const allOptions = categorisedQuestion.question.options;

    // For each trait, find the best possible option score from this question
    const questionMaxPerTrait = new Map<string, number>();

    for (const option of allOptions) {
      for (const traitScore of option.traitScores) {
        const key = traitScore.trait;
        const weightedValue = traitScore.value * phaseWeight;
        const current = questionMaxPerTrait.get(key) ?? 0;
        questionMaxPerTrait.set(key, Math.max(current, weightedValue));
      }
    }

    // Accumulate into the overall theoretical maximum
    for (const [trait, max] of questionMaxPerTrait) {
      const current = maxima.get(trait) ?? 0;
      maxima.set(trait, current + max);
    }
  }

  return maxima;
}

// ─── STEP 3: NORMALIZE TO 0–10 ──────────────────────────────

/**
 * Normalize raw accumulated scores against theoretical maxima.
 * Returns Doc1 trait scores on a 0–10 scale.
 */
function normalizeToDoc1Vector(
  rawScores: Map<string, number>,
  theoreticalMaxima: Map<string, number>
): Map<string, number> {
  const normalized = new Map<string, number>();

  for (const [trait, raw] of rawScores) {
    const max = theoreticalMaxima.get(trait);
    if (!max || max === 0) continue;
    // Scale to 0–10 and clamp to handle floating point edge cases
    const score = Math.min(10, (raw / max) * 10);
    normalized.set(trait, score);
  }

  return normalized;
}

// ─── STEP 4: BRIDGE DOC1 → DOC2 ─────────────────────────────

/**
 * Translate the normalized Doc1 vector into Doc2 trait namespace.
 * One Doc1 trait can contribute to multiple Doc2 traits, weighted
 * by the contributionWeight defined in the bridge.
 *
 * When multiple Doc1 traits map to the same Doc2 trait (e.g. both
 * "Organized" and "Attention to Detail" map to "Attention to Detail"),
 * contributions are summed and then re-capped at 10.
 */
function bridgeToDoc2Vector(
  normalizedDoc1: Map<string, number>
): TraitVector {
  const doc2Vector = new Map<string, number>();

  for (const [doc1Trait, score] of normalizedDoc1) {
    const targets = doc1ToDoc2Map.get(doc1Trait);
    if (!targets) continue;

    for (const { doc2Trait, contributionWeight } of targets) {
      const contribution = score * contributionWeight;
      const current = doc2Vector.get(doc2Trait) ?? 0;
      // Cap at 10 to prevent multi-source inflation
      doc2Vector.set(doc2Trait, Math.min(10, current + contribution));
    }
  }

  return doc2Vector;
}

// ─── STEP 5: COMPUTE CLUSTER SCORES ─────────────────────────

/**
 * Compute aggregate cluster-level scores from the answered questions.
 * Used to determine dominant cluster(s) for the hierarchical filter.
 *
 * Unlike trait-level scores, these are simply summed per cluster
 * from raw (weighted) TraitScore values. They are used for relative
 * comparison, so normalization here is less critical.
 */
export function computeClusterScores(
  answeredQuestions: AnsweredQuestion[]
): ClusterScores {
  const scores: ClusterScores = { STEM: 0, Humanities: 0, Management: 0 };

  for (const { categorisedQuestion, selectedOptionIndex } of answeredQuestions) {
    const phase = categorisedQuestion.phase;
    const phaseWeight = PHASE_WEIGHTS[phase] ?? 1.0;
    const selectedOption = categorisedQuestion.question.options[selectedOptionIndex];
    if (!selectedOption) continue;

    for (const traitScore of selectedOption.traitScores) {
      const cluster = traitScore.cluster;
      if (cluster in scores) {
        scores[cluster] += traitScore.value * phaseWeight;
      }
    }
  }

  return scores;
}

/**
 * Return clusters sorted by score descending.
 */
export function rankClusters(
  clusterScores: ClusterScores
): Array<{ cluster: keyof ClusterScores; score: number }> {
  return (Object.entries(clusterScores) as Array<[keyof ClusterScores, number]>)
    .sort(([, a], [, b]) => b - a)
    .map(([cluster, score]) => ({ cluster, score }));
}

// ─── PUBLIC API ──────────────────────────────────────────────

export interface NormalizationResult {
  doc2TraitVector: TraitVector;
  clusterScores: ClusterScores;
  // Expose internals for debugging / audit trails
  debug: {
    rawDoc1Scores: Map<string, number>;
    theoreticalMaxima: Map<string, number>;
    normalizedDoc1Scores: Map<string, number>;
  };
}

/**
 * Main entry point. Takes a complete student session and returns
 * a normalized Doc2 trait vector ready for cosine similarity matching.
 */
export function normalizeStudentSession(
  session: StudentSession
): NormalizationResult {
  const { answeredQuestions } = session;

  const rawDoc1Scores = accumulateRawDoc1Scores(answeredQuestions);
  const theoreticalMaxima = computeTheoreticalMaxima(answeredQuestions);
  const normalizedDoc1Scores = normalizeToDoc1Vector(rawDoc1Scores, theoreticalMaxima);
  const doc2TraitVector = bridgeToDoc2Vector(normalizedDoc1Scores);
  const clusterScores = computeClusterScores(answeredQuestions);

  return {
    doc2TraitVector,
    clusterScores,
    debug: {
      rawDoc1Scores,
      theoreticalMaxima,
      normalizedDoc1Scores,
    },
  };
}