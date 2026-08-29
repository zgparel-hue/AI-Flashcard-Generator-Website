import { Router } from "express";
import pool from "../db/pool.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import authenticateToken from "../middleware/authenticateToken.js";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET!;

router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        console.log(req.headers);
        console.log(req.body);

        const existingUser = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: "Username already exists."
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO users (username, password_hash)
             VALUES ($1, $2)`,
            [username, passwordHash]
        );

        res.status(201).json({
            message: "User registered successfully."
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.post("/login", async (req, res) => {
    try {

        const { username, password } = req.body;

        const result = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        const user = result.rows[0];

        const validPassword = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        const token = jwt.sign(
            {
                id: user.id
            },
            JWT_SECRET,
            {
                expiresIn: "24h"
            }
        );

        console.log(token);

        res.json({
            token
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.get("/me", authenticateToken, async (req, res) => {

    try {

        const userId = req.user!.id;

        const result = await pool.query(

            `SELECT
                id,
                username,
                created_at
            FROM users
            WHERE id = $1`,

            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found."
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