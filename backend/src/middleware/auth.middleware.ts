import {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";

interface AuthRequest
  extends Request {
  user?: any;
}

export const protect =
  async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const authHeader =
        req.headers
          .authorization;

      const token =
        authHeader?.startsWith(
          "Bearer "
        )
          ? authHeader.split(
              " "
            )[1]
          : req.query
              .token;

      if (!token) {
        res.status(401).json({
          message:
            "Unauthorized",
        });

        return;
      }

      const decoded =
        jwt.verify(
          token as string,
          process.env
            .JWT_SECRET as string
        );

      req.user =
        decoded;

      next();
    } catch (error) {
      res.status(401).json({
        message:
          "Invalid token",
      });
    }
  };