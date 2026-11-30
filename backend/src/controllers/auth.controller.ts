import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { registerSchema } from "../validators/auth.validator.js";
import jwt from "jsonwebtoken";
import { loginSchema } from "../validators/auth.validator.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";

export const register = async (
    req: Request,
    res: Response
) => {
    try {
        const validation = registerSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid input",
                errors: validation.error.issues
            });
        }

        const { name, email, password } = validation.data;

        const normalizedEmail = email.toLowerCase();

        const hashedPassword = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             ON CONFLICT (email) DO NOTHING
             RETURNING id, name, email, created_at`,
            [name, normalizedEmail, hashedPassword]
        );

        if (result.rowCount === 0) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
export const login = async (
    req: Request,
    res: Response
) => {
    try {
        const validation = loginSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid input"
            });
        }

        const { email, password } = validation.data;

        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email.toLowerCase()]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is missing");
        }

        const token = jwt.sign(
            { userId: user.id },
            secret,
            {
                algorithm: "HS256",
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
export const getMe = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const result = await pool.query(
            `SELECT id, name, email, created_at
             FROM users WHERE id = $1`,
            [req.userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.json({
            success: true,
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};