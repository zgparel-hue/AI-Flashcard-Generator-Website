import { Router } from "express";
import authenticateToken from "../middleware/authenticateToken.js";
import upload from "../middleware/upload.js";
import pool from "../db/pool.js";

const router = Router();

router.post("/", authenticateToken, upload.single("file"), async (req, res) => {

    console.log("Reached route");

    console.log(req.body);
    console.log(req.file);
        try {

            const { source_type, source_name, source_text, url } = req.body;
            const userId = req.user!.id;

            let fileData = null;
            let mimeType = null;

            if (!source_name) {
                return res.status(400).json({
                    message: "Source name is required."
                });
            }

            switch (source_type) {

                case "file": {

                    if (!req.file) {
                        return res.status(400).json({
                            message: "File is required."
                        });
                    }

                    fileData = req.file.buffer;
                    mimeType = req.file.mimetype;

                    break;
                }

                case "url": {

                    if (!url) {
                        return res.status(400).json({
                            message: "URL is required."
                        });
                    }

                    break;
                }

                case "text": {

                    if (!source_text) {
                        return res.status(400).json({
                            message: "Text is required."
                        });
                    }

                    break;
                }

                default:
                    return res.status(400).json({
                        message: "Invalid source type."
                    });

            }

            const result = await pool.query(
                `
                INSERT INTO sources
                (
                    user_id,
                    source_type,
                    source_text,
                    source_name,
                    url,
                    file_data,
                    mime_type
                )
                VALUES
                ($1, $2, $3, $4, $5, $6, $7)
                RETURNING *
                `,
                [
                    userId,
                    source_type,
                    source_text ?? null,
                    source_name,
                    url ?? null,
                    fileData,
                    mimeType
                ]
            );

            res.status(201).json(result.rows[0]);

        } catch (err) {
            console.error(err);
            res.status(500).json({
                message: "Server error."
            });
        }
    }
);

router.get("/", authenticateToken, async (req, res) => {

        try {

            const userId = req.user!.id;

            const result = await pool.query(

                `
                SELECT
                    id,
                    source_name,
                    source_type,
                    uploaded_at
                FROM sources
                WHERE user_id = $1
                ORDER BY uploaded_at DESC
                `,
                [userId]
            );

            console.log(result.rows);

            res.json(result.rows);

        } catch (err) {
            console.error(err);
            res.status(500).json({
                message: "Server error."
            });
        }
    }
);

router.get("/:sourceId", authenticateToken, async (req, res) => {

        try {

            const { sourceId } = req.params;
            const userId = req.user!.id;

            const result = await pool.query(
                `
                SELECT 
                    id,
                    source_name,
                    source_type,
                    uploaded_at
                FROM sources
                WHERE
                    user_id = $1
                    AND id = $2      
                `,
                [
                    userId,
                    sourceId
                ]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    message: "Source not found."
                });
            }

            res.json(result.rows[0]);

        } catch (err) {
            console.error(err);
            res.status(500).json({
                message: "Server error."
            });
        }
    }
);

router.get("/:sourceId/file", authenticateToken, async (req, res) => {
    try {

        const { sourceId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT
                file_data,
                mime_type,
                source_name
            FROM sources
            WHERE
                id = $1
                AND user_id = $2
                AND source_type = 'file'
            `,
            [sourceId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "File not found."
            });
        }

        const file = result.rows[0];

        res.setHeader("Content-Type", file.mime_type);
        res.setHeader(
            "Content-Disposition",
            `inline; filename="${file.source_name}"`
        );

        res.send(file.file_data);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error."
        });
    }
});

router.get("/:sourceId/url", authenticateToken, async (req, res) => {
    try {

        const { sourceId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT url FROM sources
            WHERE 
                user_id = $1
                AND id = $2
                AND source_type = 'url'
            `,
            [
                userId,
                sourceId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "URL not found."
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

router.get("/:sourceId/text", authenticateToken, async (req, res) => {
    try {

        const { sourceId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            SELECT source_text FROM sources
            WHERE 
                user_id = $1
                AND id = $2
                AND source_type = 'text'
            `,
            [
                userId,
                sourceId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Text source not found."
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

router.delete("/:sourceId", authenticateToken, async (req, res) => {

    try {

        const { sourceId } = req.params;
        const userId = req.user!.id;

        const result = await pool.query(
            `
            DELETE FROM sources
            WHERE
                id = $1
                AND user_id = $2
            RETURNING *
            `,
            [
                sourceId,
                userId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Source not found."
            });
        }

        res.json({
            message: "Source deleted successfully."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server error."
        });

    }

});

export default router;