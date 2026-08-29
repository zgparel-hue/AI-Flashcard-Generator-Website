import type { UserPayload } from "./auth.js";

declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}

export {};