import { languagesA } from "./languages-a";
import { languagesB } from "./languages-b";
import { languagesC } from "./languages-c";
import type { Language } from "./types";

export type { Language, Lesson, Bilingual, LearnCategory } from "./types";

export const languages: Language[] = [...languagesA, ...languagesB, ...languagesC];

export const totalLessons = languages.reduce((sum, l) => sum + l.lessons.length, 0);

export const getLanguage = (slug: string) => languages.find((l) => l.slug === slug);

export const getLesson = (languageSlug: string, lessonSlug: string) => {
  const language = getLanguage(languageSlug);
  if (!language) return undefined;
  const index = language.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return undefined;
  return {
    language,
    lesson: language.lessons[index],
    index,
    previous: index > 0 ? language.lessons[index - 1] : undefined,
    next: index < language.lessons.length - 1 ? language.lessons[index + 1] : undefined,
  };
};
