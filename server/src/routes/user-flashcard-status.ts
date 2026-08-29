import { Router } from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import pool from "../db/pool.js";

const router = Router();

router.patch("/flashcards/:cardId", authenticateToken, async (req, res) => {

    try {

        const { cardId } = req.params;
        const { userStatus, userAnswers } = req.body;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            UPDATE user_flashcard_status 
            SET 
                user_status = $1,
                user_answer = $2
            WHERE
                flashcard_id = $3
                AND user_id = $4
            `,
            [
                userStatus,
                userAnswers,
                cardId,
                userId
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "User Flashcard Status not found."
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

router.get("/flashcards/:cardId", authenticateToken, async (req, res) => {

    try {

        const { cardId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT 
                user_status,
                user_answer
            FROM user_flashcard_status
            WHERE
                flashcard_id = $1
                AND user_id = $2
            `,
            [
                cardId,
                userId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User Flashcard Status not found."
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