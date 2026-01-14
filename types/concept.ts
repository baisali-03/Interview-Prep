export type ConceptLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced';

export type ConceptCategory =
  | 'Core'
  | 'Hooks'
  | 'Performance'
  | 'Advanced'
  | 'JavaScript'
  | 'Patterns'
  | 'Architecture';

export interface Concept {
  slug: string;
  title: string;
  level: ConceptLevel;
  category: ConceptCategory;
  definition: string;
  analogy: string;
  example: string;
  mistakes: string[];
  interview: string;
  explain30: string;
}
export const CATEGORY_META = {
  Core: { icon: '🧠', color: '#6366f1' },
  Hooks: { icon: '🪝', color: '#2563eb' },
  Performance: { icon: '🚀', color: '#16a34a' },
  Advanced: { icon: '⚙️', color: '#dc2626' },
  JavaScript: { icon: '📜', color: '#f59e0b' },
  Patterns: { icon: '🧩', color: '#0d9488' },
  Architecture: { icon: '🏗️', color: '#7c3aed' }
} as const;
