import { Router } from "express";
import pool from "../db/pool.js";
import authenticateToken from "../middleware/authenticateToken.js";

const router = Router();

router.get("/", authenticateToken, async (req, res) => {

    try {

        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT
                (SELECT COUNT(*)
                    FROM sources
                    WHERE user_id = $1) AS sources,

                (SELECT COUNT(*)
                    FROM quizzes
                    WHERE user_id = $1) AS quizzes,

                (SELECT COUNT(*)
                    FROM user_quiz_status
                    WHERE
                        user_id = $1
                        AND finished = TRUE) AS completed_quizzes,

                (
                    SELECT
                        COALESCE(
                            ROUND(
                                AVG(
                                    u.score::numeric /
                                    q.no_items * 100
                                ),
                                2
                            ),
                            0
                        )
                    FROM user_quiz_status u
                    JOIN quizzes q
                        ON q.id = u.quiz_id
                    WHERE
                        u.user_id = $1
                        AND finished = TRUE
                ) AS average_score,

                (
                    SELECT
                        COALESCE(
                            MAX(
                                u.score::numeric /
                                q.no_items * 100
                            ),
                            0
                        )
                    FROM user_quiz_status u
                    JOIN quizzes q
                        ON q.id = u.quiz_id
                    WHERE
                        u.user_id = $1
                        AND finished = TRUE
                ) AS best_score,

                (
                    SELECT COUNT(*)
                    FROM user_flashcard_status
                    WHERE user_id = $1
                ) AS questions_answered,

                (
                    SELECT COUNT(*)
                    FROM user_flashcard_status
                    WHERE
                        user_id = $1
                        AND user_status = 'correct'
                ) AS correct_answers,

                (
                    SELECT COUNT(*)
                    FROM user_flashcard_status
                    WHERE
                        user_id = $1
                        AND user_status = 'wrong'
                ) AS wrong_answers
            `,
            [userId]
        );

        res.json(result.rows[0]);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

export default router;