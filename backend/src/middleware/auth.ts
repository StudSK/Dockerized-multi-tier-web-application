import { Request, Response, NextFunction } from 'express';
import { verifyToken, TokenPayload } from '../jwt.utils';

export interface AuthRequest extends Request {
  user?: TokenPayload;
  params: { [key: string]: string };
  body: any;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Missing or invalid authorization header' });
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    if (!payload) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Authentication error' });
  }
}
