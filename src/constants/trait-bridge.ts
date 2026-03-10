// ============================================================
// TRAIT BRIDGE
// ============================================================
// This is the semantic contract between the psychometric system
// (Doc1 trait namespace) and the career guidance system
// (Doc2 trait namespace).
//
// One Doc1 trait can map to multiple Doc2 traits (e.g. "Spatial"
// maps to both "Spatial Reasoning" and "Visual-Spatial Intelligence").
// The contribution is split evenly across all target traits unless
// a custom weight is specified.
//
// Any Doc2 traits NOT listed in any bridge entry are considered
// UNMEASURED — the psychometric instrument cannot assess them.
// The engine will flag these rather than silently zero them out.
// ============================================================

export interface BridgeEntry {
  // The Doc1 trait name from the psychometric questions
  doc1Trait: string;
  // Maps to one or more Doc2 career node trait names
  // with an optional per-target contribution weight (defaults to 1.0)
  targets: Array<{
    doc2Trait: string;
    contributionWeight?: number; // Relative share of the score (default 1.0)
  }>;
}

export const TRAIT_BRIDGE: BridgeEntry[] = [
  {
    doc1Trait: 'Analytical',
    targets: [
      { doc2Trait: 'Analytical Thinking', contributionWeight: 1.0 },
      { doc2Trait: 'Pattern Recognition', contributionWeight: 0.7 },
    ],
  },
  {
    doc1Trait: 'Logical',
    targets: [
      { doc2Trait: 'Logical Reasoning', contributionWeight: 1.0 },
      { doc2Trait: 'Mathematical Thinking', contributionWeight: 0.6 },
    ],
  },
  {
    doc1Trait: 'Spatial',
    targets: [
      { doc2Trait: 'Spatial Reasoning', contributionWeight: 1.0 },
      { doc2Trait: 'Visual-Spatial Intelligence', contributionWeight: 0.8 },
    ],
  },
  {
    doc1Trait: 'Technical',
    targets: [
      { doc2Trait: 'Technical Aptitude', contributionWeight: 1.0 },
      { doc2Trait: 'Mechanical Aptitude', contributionWeight: 0.7 },
    ],
  },
  {
    doc1Trait: 'Systematic',
    targets: [
      { doc2Trait: 'Systems Thinking', contributionWeight: 1.0 },
    ],
  },
  {
    doc1Trait: 'Attention to Detail',
    targets: [
      { doc2Trait: 'Attention to Detail', contributionWeight: 1.0 },
    ],
  },
  {
    doc1Trait: 'Empathy',
    targets: [
      { doc2Trait: 'Empathy', contributionWeight: 1.0 },
      { doc2Trait: 'User Empathy', contributionWeight: 0.7 },
      { doc2Trait: 'Interpersonal Skills', contributionWeight: 0.6 },
    ],
  },
  {
    doc1Trait: 'Creative',
    targets: [
      { doc2Trait: 'Creativity', contributionWeight: 1.0 },
    ],
  },
  {
    doc1Trait: 'Verbal',
    targets: [
      { doc2Trait: 'Communication', contributionWeight: 1.0 },
    ],
  },
  {
    doc1Trait: 'Social',
    targets: [
      { doc2Trait: 'Interpersonal Skills', contributionWeight: 0.8 },
      { doc2Trait: 'Social Awareness', contributionWeight: 0.8 },
    ],
  },
  {
    doc1Trait: 'Reflective',
    targets: [
      { doc2Trait: 'Research Aptitude', contributionWeight: 0.8 },
      { doc2Trait: 'Abstract Reasoning', contributionWeight: 0.5 },
    ],
  },
  {
    doc1Trait: 'Leadership',
    targets: [
      { doc2Trait: 'Leadership', contributionWeight: 1.0 },
      { doc2Trait: 'Vision', contributionWeight: 0.5 },
    ],
  },
  {
    doc1Trait: 'Strategic',
    targets: [
      { doc2Trait: 'Strategic Thinking', contributionWeight: 1.0 },
      { doc2Trait: 'Risk Assessment', contributionWeight: 0.5 },
    ],
  },
  {
    doc1Trait: 'Decisive',
    targets: [
      { doc2Trait: 'Decision Making', contributionWeight: 1.0 },
    ],
  },
  {
    doc1Trait: 'Persuasive',
    targets: [
      { doc2Trait: 'Communication', contributionWeight: 0.9 },
    ],
  },
  {
    doc1Trait: 'Organized',
    targets: [
      { doc2Trait: 'Attention to Detail', contributionWeight: 0.7 },
      { doc2Trait: 'Project Management', contributionWeight: 0.8 },
    ],
  },
];

// ─── DERIVED LOOKUP MAPS ─────────────────────────────────────

/**
 * Forward map: Doc1 trait → list of (Doc2 trait, weight) targets
 */
export const doc1ToDoc2Map: Map<
  string,
  Array<{ doc2Trait: string; contributionWeight: number }>
> = new Map(
  TRAIT_BRIDGE.map((entry) => [
    entry.doc1Trait,
    entry.targets.map((t) => ({
      doc2Trait: t.doc2Trait,
      contributionWeight: t.contributionWeight ?? 1.0,
    })),
  ])
);

/**
 * All Doc2 trait names that ARE measurable via the psychometric instrument.
 * Any Doc2 trait NOT in this set is considered unmeasured.
 */
export const measurableDoc2Traits: Set<string> = new Set(
  TRAIT_BRIDGE.flatMap((entry) => entry.targets.map((t) => t.doc2Trait))
);

/**
 * Given a Doc2 trait name, determine if the psychometric system can
 * measure it (directly or partially via the bridge).
 */
export function isMeasurable(doc2Trait: string): boolean {
  return measurableDoc2Traits.has(doc2Trait);
}