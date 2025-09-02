// /src/controllers/joinUs.controllers.ts
import { Request, Response } from 'express';
import admin from '../firebase';
import fetch from 'node-fetch'; // Pastikan kamu sudah install node-fetch
import { Timestamp } from 'firebase-admin/firestore';

interface JoinUs {
  id?: string;
  name: string;
  salary: number;
  address: string;
  email: string;
  number: string;
  note: string;
  position: string;
  createdAt?: Timestamp | any; // Untuk sorting berdasarkan waktu data masuk
}

export const getJoinUs = async (req: Request, res: Response) => {
  try {
    const snapshot = await admin.firestore().collection('joinUs').get();
    
    const joinUs: JoinUs[] = snapshot.docs.map((doc) => {
      const data = doc.data() as JoinUs;
      return {
        id: doc.id,
        ...data,
      };
    });

    res.status(200).json({ success: true, data: joinUs });
  } catch (error) {
    console.error('Error fetching joinUs:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch joinUs' });
  }
};

export const addJoinUs = async (req: Request, res: Response) => {
  try {
    const { name, email, address, salary, number, note, position, captchaToken } = req.body;

    if (!name || !email || !address || !salary || !number || !note || !position) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    // ✅ Verifikasi captcha ke Google
    // const params = new URLSearchParams();
    // params.append("secret", process.env.RECAPTCHA_SECRET_KEY!);
    // params.append("response", captchaToken);

    // const captchaResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/x-www-form-urlencoded" },
    //   body: params,
    // });

    // const captchaData = await captchaResponse.json();
    // console.log("Captcha verification response:", captchaData);

    // if (!captchaData.success) {
    //   return res.status(400).json({ success: false, error: "Captcha verification failed" });
    // }

    // PERBAIKAN: Pastikan salary adalah number
    const salaryAsNumber = parseFloat(salary);
    if (isNaN(salaryAsNumber)) {
        return res.status(400).json({ success: false, error: "Salary must be a valid number." });
    }

    // Tipe Omit digunakan agar `id` tidak perlu ada di `newJoinUs`
    const newJoinUs: Omit<JoinUs, 'id'> = {
      name,
      email,
      address,
      salary: salaryAsNumber, // Gunakan salary yang sudah dikonversi
      number,
      note,
      position,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    const docRef = await admin.firestore().collection("joinUs").add(newJoinUs);

    res.status(201).json({ success: true, id: docRef.id, ...newJoinUs });
  } catch (error) {
    console.error("Error adding joinUs:", error);
    res.status(500).json({ success: false, error: "Failed to add joinUs" });
  }
};


// export const addContact = async (req: Request, res: Response) => {
//   try {
//     const { name, email, subject, message } = req.body;

//     if (!name || !email || !subject || !message) {
//       return res.status(400).json({ success: false, error: 'All fields are required' });
//     }

//     // ✅ Verifikasi captcha ke Google
//     const secretKey = process.env.RECAPTCHA_SECRET_KEY;
//     const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${req.body.captchaToken}`;

//     const captchaResponse = await fetch(verifyUrl, { method: 'POST' });
//     const captchaData = await captchaResponse.json();

//     if (!captchaData.success) {
//       return res.status(400).json({ success: false, error: 'Captcha verification failed' });
//     }


//     const newContact: Contact = {
//       name,
//       email,
//       subject,
//       message,
//       createdAt: admin.firestore.FieldValue.serverTimestamp() as any,
//     };

//     const docRef = await admin.firestore().collection('contacts').add(newContact);

//     res.status(201).json({ success: true, id: docRef.id, ...newContact });
//   } catch (error) {
//     console.error('Error adding contact:', error);
//     res.status(500).json({ success: false, error: 'Failed to add contact' });
//   }
// };