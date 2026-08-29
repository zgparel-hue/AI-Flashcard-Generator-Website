import type { Request, Response, NextFunction } from "express";
import type { UserPayload } from "../types/auth.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export default function authenticateToken(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Access token required."
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access token required."
        });
    }

    try {
        console.log("JWT_SECRET:", process.env.JWT_SECRET);
        
        const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;

        req.user = decoded;

        next();
    } catch {
        return res.status(403).json({
            message: "Invalid token."
        });
    }
}