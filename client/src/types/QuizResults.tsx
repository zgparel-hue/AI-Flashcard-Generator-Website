export interface QuestionResult {
    id: number;
    question: string;
    correctAnswers: string[];
    userAnswers: string[];
    status: "correct" | "wrong";
    difficulty: string;
    format: string;
}

export default interface QuizResults {
    quizName: string;
    score: number;
    total: number;
    finished: boolean;
    questions: QuestionResult[];
}