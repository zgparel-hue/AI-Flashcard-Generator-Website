import API_URL from "./api";

export async function getFlashcards(
    token: string,
    quizId: number
) {

    const response = await fetch(
        `${API_URL}/flashcards/quizzes/${quizId}`,
        {
            method: "GET",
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

export async function updateFlashcardStatus(
    token: string,
    userStatus: string,
    userAnswers: string[],
    cardId: number
) {

    const response = await fetch(
        `${API_URL}/user-flashcard-status/flashcards/${cardId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                userStatus,
                userAnswers
            })
        }
    );

    if (!response.ok) {

        let message = "Failed to update flashcard status.";

        try {

            const data = await response.json();
            message = data.message;

        } catch {
            // Ignore since 204 responses have no body.
        }

        throw new Error(message);

    }

}