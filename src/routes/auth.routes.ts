// src/routes/auth.routes.ts
import express from 'express';
import { auth } from '../firebase'; // Dari firebase.ts

const router = express.Router();

router.post('/login', async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) {
    return res.status(400).json({ error: 'No token provided' });
  }

  try {
    const decodedToken = await auth.verifyIdToken(idToken);
    // Token valid, dapatkan user ID
    const uid = decodedToken.uid;
    // Buat session atau JWT di sini (contoh: return success)
    // Misalnya, gunakan jsonwebtoken untuk generate token custom
    // const sessionToken = jwt.sign({ uid }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(200).json({ message: 'Login successful', uid });
  } catch (error) {
    console.error(error);
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;