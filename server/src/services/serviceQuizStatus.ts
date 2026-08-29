import pool from "../db/pool.js";

export default async function postUserQuizStatus(
    quizId : number, 
    userId : number
) : Promise<void> {

    try {

        await pool.query(
            `
            INSERT INTO user_quiz_status (
                quiz_id,
                user_id
            ) VALUES ($1, $2)
            `,
            [
                quizId,
                userId
            ]
        );

    } catch (err) {
        
        throw err;
    }
}