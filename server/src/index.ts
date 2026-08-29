import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usersRouter from "./routes/users.js";
import flashcardsRouter from "./routes/flashcards.js";
import sourcesRouter from "./routes/sources.js";
import quizzesRouter from "./routes/quizzes.js";
import userFlashcardStatusRouter from "./routes/user-flashcard-status.js";
import userQuizStatusRouter from "./routes/user-quiz-status.js";
import dashboardRouter from "./routes/dashboard.js";
import pool from "./db/pool.js";

dotenv.config();

console.log({
    DB_USER: process.env.DB_USER,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_PORT: process.env.DB_PORT,
});

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.use("/users", usersRouter);
app.use("/flashcards", flashcardsRouter);
app.use("/quizzes", quizzesRouter);
app.use("/sources", sourcesRouter);
app.use("/user-flashcard-status", userFlashcardStatusRouter);
app.use("/user-quiz-status", userQuizStatusRouter);
app.use("/dashboard", dashboardRouter);

console.log(process.env.DB_NAME);

app.get("/", async (req, res) => { 
    try {
        await pool.query("SELECT NOW()");
        res.send("Flashcard API is running!");
    } catch (err) {
        console.error(err);
        res.status(500).send("Database connection failed.");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});