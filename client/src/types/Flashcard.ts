export default interface Flashcard {
    id: number;
    answers: string[];
    question: string;
    choices: string[];
    difficulty_level: string;
    format: string;
}