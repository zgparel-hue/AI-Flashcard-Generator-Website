import API_URL from "./api";

export async function generateQuiz(
    token: string,
    sourceId: number,
    quizName: string,
    difficultyLevel: string,
    format: string[],
    numberItems: number
) {

    const response = await fetch(
        `${API_URL}/quizzes/sources/${sourceId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                newQuizName: quizName,
                difficultyLevel,
                format,
                numberItems
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function getQuiz(
    token: string,
    quizId: number
) {

    const response = await fetch(
        `${API_URL}/quizzes/${quizId}`,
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

export async function getSourceQuizzes(
    token: string,
    sourceId: number
) {

    const response = await fetch(
        `${API_URL}/quizzes/sources/${sourceId}`,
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

export async function updateQuizStatus(
    token: string,
    quizId: number,
    updatedScore: number
) {

    const response = await fetch(
        `${API_URL}/user-quiz-status/quizzes/${quizId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                updatedScore
            })
        }
    );

    if (!response.ok) {

        let message = "Failed to update quiz status.";

        try {
            const data = await response.json();
            message = data.message;
        } catch {
            // 204 responses have no body
        }

        throw new Error(message);
    }

}

export async function deleteQuiz(
    token: string,
    quizId: number
) {

    const response = await fetch(
        `${API_URL}/quizzes/${quizId}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {

        const data = await response.json();

        throw new Error(data.message);
    }

}

export async function updateQuizName(
    token: string,
    quizId: number,
    quizName: string
) {

    const response = await fetch(
        `${API_URL}/quizzes/${quizId}`,
        {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                newQuizName : quizName
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;

}