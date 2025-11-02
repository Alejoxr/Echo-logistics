import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    const token = req.header("Authorization")?.split(" ")[1];

    if (!token) {
        return res.status(403).json({ success: false, message: "Acceso denegado. Token no proporcionado." });
    }

    jwt.verify(token, process.env.JWT_SECRET || "secretKey", (err, user) => {
        if (err) {
            return res.status(403).json({ success: false, message: "Token inválido o expirado." });
        }
        (req as any).user = user; // Guardamos los datos del usuario en la request
        next();
    });
};
