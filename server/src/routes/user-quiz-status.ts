import { Router } from "express";
import pool from "../db/pool.js";
import authenticateToken from "../middleware/authenticateToken.js";

const router = Router();

router.patch("/quizzes/:quizId", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;
        const { updatedScore } = req.body;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            UPDATE user_quiz_status
            SET 
                finished = TRUE,
                score = $1,
                completed_at = CURRENT_TIMESTAMP
            WHERE
                user_id = $2
                AND quiz_id = $3
            `,
            [
                updatedScore,
                userId,
                quizId
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "User Quiz Status not found."
            });
        }

        res.sendStatus(204);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.get("/quizzes/:quizId", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT
                finished,
                score,
                completed_at
            FROM user_quiz_status
            WHERE 
                user_id = $1
                AND quiz_id = $2
            `,
            [
                userId,
                quizId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User Quiz Status not found."
            });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

export default router;