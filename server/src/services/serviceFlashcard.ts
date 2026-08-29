import type { FlashcardAIResponse } from "../types/flashcard.js";
import pool from "../db/pool.js";

export async function postFlashcards(
    flashcards: FlashcardAIResponse,
    quizId: number,
    userId: number
): Promise<void> {

    try {

        if ("error" in flashcards) {
            throw new Error(flashcards.error);
        }

        const flashcardList = flashcards.flashcards;

        for (const flashcard of flashcardList) {

            const result = await pool.query(
                `
                INSERT INTO flashcards (
                    quiz_id,
                    answers,
                    question,
                    choices,
                    difficulty_level,
                    format
                )
                VALUES ($1,$2,$3,$4,$5,$6)
                RETURNING id;
                `,
                [
                    quizId,
                    flashcard.answers,
                    flashcard.question,
                    flashcard.choices,
                    flashcard.difficulty_level,
                    flashcard.format
                ]
            );

            const cardId = result.rows[0].id;

            await postUserFlashcardStatus(cardId, userId);
        }

    } catch (err) {

        throw err;
    }
}

async function postUserFlashcardStatus(
    cardId : number,
    userId : number,
) : Promise<void> {

    try {

        await pool.query(
            `
            INSERT INTO user_flashcard_status (
                flashcard_id,
                user_id,
                user_answer
            )
            VALUES ($1, $2, $3)
            `,
            [
                cardId,
                userId,
                []
            ]
        );

    } catch (err) {
        
        throw err;
    }
}