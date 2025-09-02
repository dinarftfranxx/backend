import { Request, Response, NextFunction } from 'express';
import admin from '../firebase';

// Extend tipe Request untuk menyimpan user
declare module 'express' {
  interface Request {
    user?: admin.auth.DecodedIdToken;
  }
}

export const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const idToken = authHeader && authHeader.split('Bearer ')[1];

  if (!idToken) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Token verification failed:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
};