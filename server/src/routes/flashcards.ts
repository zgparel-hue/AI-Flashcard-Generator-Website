import { Router } from "express";
import pool from "../db/pool.js";
import authenticateToken from "../middleware/authenticateToken.js";

const router = Router();

router.get("/quizzes/:quizId", authenticateToken, async (req, res) => {
    
    try {

        const { quizId } = req.params;
        const userId = req.user!.id;
        
        const result = await pool.query(
            `
            SELECT
                f.id,
                f.answers,
                f.question,
                f.choices,
                f.difficulty_level,
                f.format
            FROM flashcards f
            JOIN quizzes q
                ON f.quiz_id = q.id
            WHERE
                f.quiz_id = $1
                AND q.user_id = $2
            `,
            [quizId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Flashcards not found."
            });
        }

        res.json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.get("/:cardId", authenticateToken, async (req, res) => {
    try {

        const { cardId } = req.params;
        const userId = req.user!.id;
        
        const result = await pool.query(
            `
            SELECT
                f.answers,
                f.question,
                f.choices,
                f.difficulty_level,
                f.format
            FROM flashcards f
            JOIN quizzes q
                ON f.quiz_id = q.id
            WHERE 
                f.id = $1
                AND q.user_id = $2
            `,
            [cardId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Flashcard not found."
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