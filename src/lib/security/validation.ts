export type StudyMode = "sheet" | "exercise" | "quiz" | "exam" | "flashcards";

export type GeneratedQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type GeneratedFlashcard = { front: string; back: string };

export function isStudyMode(value: unknown): value is StudyMode {
  return typeof value === "string" &&
    ["sheet", "exercise", "quiz", "exam", "flashcards"].includes(value);
}

export function isValidGeneratedQuiz(value: unknown, expectedCount: number): value is {
  title?: string;
  questions: GeneratedQuestion[];
} {
  if (!value || typeof value !== "object") return false;
  const questions = (value as { questions?: unknown }).questions;
  if (!Array.isArray(questions) || questions.length !== expectedCount) return false;

  return questions.every((item) => {
    if (!item || typeof item !== "object") return false;
    const question = item as Record<string, unknown>;
    return typeof question.question === "string" &&
      question.question.length > 0 && question.question.length <= 1_000 &&
      Array.isArray(question.options) && question.options.length === 4 &&
      question.options.every((option) => typeof option === "string" && option.length > 0 && option.length <= 500) &&
      Number.isInteger(question.answer) && Number(question.answer) >= 0 && Number(question.answer) <= 3 &&
      typeof question.explanation === "string" && question.explanation.length <= 3_000;
  });
}

export function isValidGeneratedFlashcards(value: unknown): value is {
  title?: string;
  cards: GeneratedFlashcard[];
} {
  if (!value || typeof value !== "object") return false;
  const cards = (value as { cards?: unknown }).cards;
  if (!Array.isArray(cards) || cards.length < 5 || cards.length > 15) return false;

  return cards.every((item) => {
    if (!item || typeof item !== "object") return false;
    const card = item as Record<string, unknown>;
    return typeof card.front === "string" && card.front.length > 0 && card.front.length <= 500 &&
      typeof card.back === "string" && card.back.length > 0 && card.back.length <= 2_000;
  });
}
