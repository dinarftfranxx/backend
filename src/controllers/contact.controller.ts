// /src/controllers/contact.controllers.ts
import { Request, Response } from 'express';
import admin from '../firebase';
import fetch from 'node-fetch'; // Pastikan kamu sudah install node-fetch

interface Contact {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: FirebaseFirestore.Timestamp | null;
}

export const getContacts = async (req: Request, res: Response) => {
  try {
    const snapshot = await admin.firestore().collection('contacts').get();

    const contacts: Contact[] = snapshot.docs.map((doc) => {
      const data = doc.data() as Contact;
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt || null, // Tidak perlu konversi ke string
      };
    });

    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch contacts' });
  }
};

// Ganti fungsi addContacts yang lama dengan yang ini
export const addContacts = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message, captchaToken } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    // 1. Validasi Captcha Token
    if (!captchaToken) {
      return res.status(400).json({ success: false, error: "Captcha token is required" });
    }

    // 2. Verifikasi captcha ke Google
    const params = new URLSearchParams();
    params.append("secret", process.env.RECAPTCHA_SECRET_KEY!);
    params.append("response", captchaToken);

    const captchaResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body: params,
    });

    const captchaData: any = await captchaResponse.json();

    // Cek jika verifikasi gagal
    if (!captchaData.success) {
      console.error("Captcha verification failed:", captchaData['error-codes']);
      return res.status(400).json({ success: false, error: "Captcha verification failed" });
    }

    // 3. Jika berhasil, lanjutkan simpan data
    const newContact: Contact = {
      name,
      email,
      subject,
      message,
      createdAt: admin.firestore.FieldValue.serverTimestamp() as any,
    };

    const docRef = await admin.firestore().collection("contacts").add(newContact);

    res.status(201).json({ success: true, id: docRef.id, ...newContact });
  } catch (error) {
    console.error("Error adding contact:", error);
    res.status(500).json({ success: false, error: "Failed to add contact" });
  }
};