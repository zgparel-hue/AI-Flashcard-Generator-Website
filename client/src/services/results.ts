import API_URL from "./api";

import type QuizResults from "../types/QuizResults";

export async function getQuizResults(
    token: string,
    quizId: number
): Promise<QuizResults> {

    const response = await fetch(
        `${API_URL}/quizzes/${quizId}/results`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}