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

export interface InterviewQA {
  question: string;
  answer: string;
}

export interface Concept {
  slug: string;
  title: string;
  level: ConceptLevel;
  category: ConceptCategory;
  definition: string;
  analogy: string;
  example: string;
  mistakes: string[];
  // interview: string;
  explain30: string;
  interviewQnA: InterviewQA[];
}
