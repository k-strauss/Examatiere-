import test from "node:test";
import assert from "node:assert/strict";
import {
  isStudyMode,
  isValidGeneratedFlashcards,
  isValidGeneratedQuiz,
} from "../src/lib/security/validation";

test("only known study modes are accepted", () => {
  assert.equal(isStudyMode("quiz"), true);
  assert.equal(isStudyMode("exam"), true);
  assert.equal(isStudyMode("admin"), false);
  assert.equal(isStudyMode(null), false);
});

test("quiz output must have the expected number of bounded questions", () => {
  const questions = Array.from({ length: 8 }, () => ({
    question: "Question ?",
    options: ["A", "B", "C", "D"],
    answer: 0,
    explanation: "Explication.",
  }));
  assert.equal(isValidGeneratedQuiz({ questions }, 8), true);
  assert.equal(isValidGeneratedQuiz({ questions: questions.slice(1) }, 8), false);
  assert.equal(isValidGeneratedQuiz({
    questions: questions.map((question) => ({ ...question, answer: 9 })),
  }, 8), false);
  assert.equal(isValidGeneratedQuiz({
    questions: questions.map((question) => ({ ...question, options: ["A", "B"] })),
  }, 8), false);
});

test("flashcards output must contain 5 to 15 bounded cards", () => {
  const cards = Array.from({ length: 10 }, () => ({ front: "Question", back: "Réponse" }));
  assert.equal(isValidGeneratedFlashcards({ cards }), true);
  assert.equal(isValidGeneratedFlashcards({ cards: cards.slice(0, 4) }), false);
  assert.equal(isValidGeneratedFlashcards({
    cards: cards.map((card) => ({ ...card, front: "" })),
  }), false);
});
