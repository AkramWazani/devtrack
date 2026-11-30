import type {
    Request,
    Response,
    NextFunction
} from "express";

import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    userId?: number;
}

export const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Access denied"
        });
    }

    const token = authHeader.slice(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return res.status(500).json({
            success: false,
            message: "Server configuration error"
        });
    }

    try {
        const decoded = jwt.verify(token, secret, {
            algorithms: ["HS256"]
        });

        if (
            typeof decoded !== "object" ||
            typeof decoded.userId !== "number"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        req.userId = decoded.userId;

        next();

    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};