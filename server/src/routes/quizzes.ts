import { Router } from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import { buildPrompt, generateFlashcards } from "../services/serviceAI.js";
import { fetchSource, extractSourceText } from "../services/serviceSource.js";
import { postFlashcards } from "../services/serviceFlashcard.js";
import postUserQuizStatus from "../services/serviceQuizStatus.js";
import pool from "../db/pool.js";

const router = Router();

router.post("/sources/:sourceId", authenticateToken, async(req, res) => {

    console.log("Generate quiz route hit");

    await pool.query("BEGIN");

    try {

        const { sourceId } = req.params;
        const { newQuizName, difficultyLevel, format, numberItems } = req.body;
        const userId = req.user!.id;

        const existingQuiz = await pool.query(
            `
            SELECT * FROM quizzes
            WHERE
                quiz_name = $1
                AND user_id = $2
                AND source_id = $3
            `,
            [
                newQuizName,
                userId,
                sourceId
            ]
        );

        if (existingQuiz.rows.length > 0) {
            return res.status(409).json({
                message: "Quiz already exists."
            });
        }

        console.log("Existing quizzes:", existingQuiz.rows.length);

        const source = await fetchSource(Number(sourceId), userId);
        const text = await extractSourceText(source);

        const generatedPrompt = 
            await buildPrompt (
                text, 
                difficultyLevel, 
                format, 
                numberItems
            );

        const result = await pool.query(
            `
            INSERT INTO quizzes (
                user_id,
                source_id,
                quiz_name,
                difficulty_level,
                format,
                generation_prompt,
                no_items
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id;
            `,
            [
                userId,
                sourceId,
                newQuizName,
                difficultyLevel,
                format,
                generatedPrompt,
                numberItems
            ]
        );

        const flashcards = await generateFlashcards(
            text, 
            difficultyLevel, 
            format, 
            numberItems
        );
        
        const quizId = result.rows[0].id;
        await postFlashcards(flashcards, quizId, userId);
        await postUserQuizStatus(quizId, userId);

        await pool.query("COMMIT");

        res.status(201).json({
            message: "Quiz successfully created.",
            quizId
        });

    } catch (err) {

        await pool.query("ROLLBACK");

        if (err instanceof Error && err.message === "GROQ_RATE_LIMIT") {
            return res.status(429).json({
                message:
                    "The AI service is currently busy or has reached its usage limit. Please try again later."
            });
        }

        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.patch("/:quizId", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;
        const { newQuizName } = req.body;
        const userId = req.user!.id;

        if (!newQuizName || !newQuizName.trim()) {
            return res.status(400).json({
                message: "Quiz name is required."
            });
        }

        const result = await pool.query(
            `
            UPDATE quizzes
            SET quiz_name = $1
            WHERE
                id = $2
                AND user_id = $3
            RETURNING
                id,
                quiz_name,
                difficulty_level,
                format,
                no_items,
                created_at
            `,
            [
                newQuizName.trim(),
                quizId,
                userId
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Quiz not found."
            });
        }

        const quiz = result.rows[0];

        if (typeof quiz.format === "string") {
            quiz.format = quiz.format
                .replace("{", "")
                .replace("}", "")
                .split(",")
                .filter(Boolean);
        }

        res.json(quiz);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

router.get("/:quizId", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;

        const result = await pool.query(
            `
            SELECT
                id,
                quiz_name,
                difficulty_level,
                format,
                no_items,
                created_at
            FROM quizzes 
            WHERE id = $1
            `,
            [quizId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Quiz not found."
            });
        }

        const quiz = result.rows[0];

        quiz.format = quiz.format
            .replace("{", "")
            .replace("}", "")
            .split(",")
            .filter(Boolean);

        res.json(quiz);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.get("/sources/:sourceId", authenticateToken, async (req, res) => {

    try {

        const { sourceId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT
                q.id,
                q.quiz_name,
                q.difficulty_level,
                q.format,
                q.no_items,
                q.created_at,

                uqs.finished,
                uqs.score

            FROM quizzes q

            JOIN user_quiz_status uqs
                ON q.id = uqs.quiz_id

            WHERE
                q.source_id = $1
                AND uqs.user_id = $2

            ORDER BY q.created_at DESC
            `,
            [
                sourceId,
                userId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Quizzes not found."
            });
        }

        const quizzes = result.rows;

        quizzes.forEach(quiz => {

            quiz.format = quiz.format
                .replace("{", "")
                .replace("}", "")
                .split(",")
                .filter(Boolean);

        });

        res.json(quizzes);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

router.delete("/:quizId", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            DELETE FROM quizzes
            WHERE
                id = $1
                AND user_id = $2
            RETURNING *
            `,
            [
                quizId,
                userId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Quiz not found."
            });
        }

        res.json({
            message: "Quiz deleted successfully."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

router.get("/:quizId/results", authenticateToken, async (req, res) => {

    try {

        const { quizId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT
                q.quiz_name,
                uqs.score,
                uqs.finished,
                f.id,
                f.question,
                f.answers,
                f.difficulty_level,
                f.format,
                ufs.user_answer,
                ufs.user_status
            FROM quizzes q

            JOIN user_quiz_status uqs
                ON q.id = uqs.quiz_id

            JOIN flashcards f
                ON q.id = f.quiz_id

            JOIN user_flashcard_status ufs
                ON f.id = ufs.flashcard_id
                AND ufs.user_id = uqs.user_id

            WHERE
                q.id = $1
                AND uqs.user_id = $2

            ORDER BY f.id
            `,
            [
                quizId,
                userId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Results not found."
            });
        }

        const rows = result.rows;

        res.json({
            newQuizName: rows[0].quiz_name,
            score: rows[0].score,
            total: rows.length,
            finished: rows[0].finished,

            questions: rows.map(row => ({
                id: row.id,
                question: row.question,
                correctAnswers: row.answers,
                userAnswers: row.user_answer,
                status: row.user_status,
                difficulty: row.difficulty_level,
                format: row.format
            }))
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

export default router;