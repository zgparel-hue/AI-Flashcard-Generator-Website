export interface Flashcard {

    question: string;

    choices: string[];

    answers: string[];

    difficulty_level:
        | "easy"
        | "medium"
        | "hard";

    format:
        | "multiple-choice"
        | "identification"
        | "true/false"
        | "enumeration";
}

export type FlashcardAIResponse =
    | {
        flashcards: Flashcard[];
      }
    | {
        error: string;
      };