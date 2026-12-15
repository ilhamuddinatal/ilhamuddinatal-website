export interface Bilingual {
  en: string;
  ps: string;
}

export interface Lesson {
  slug: string;
  title: Bilingual;
  /** Explanation paragraphs separated by a blank line. Lines starting with "- " render as bullets. */
  body: Bilingual;
  code: string;
  output: string;
  exercise: Bilingual;
  answer: Bilingual;
}

export type LearnCategory = "web" | "programming" | "data" | "mobile" | "systems";

export interface Language {
  slug: string;
  name: string;
  tagline: Bilingual;
  color: string;
  category: LearnCategory;
  lessons: Lesson[];
}
