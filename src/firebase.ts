// src/firebase.ts
import admin from 'firebase-admin';
import serviceAccount from '../credentials/firebase-service-account.json';

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
      databaseURL: 'https://<backendcompanyprofile>.firebaseio.com',
    });
    console.log('Firebase Admin initialized successfully');
  } catch (error) {
    console.error('Firebase Admin initialization failed:', error);
    throw new Error('Failed to initialize Firebase Admin');
  }
}

export const auth = admin.auth();
export const db = admin.firestore(); // Opsional, kalau pakai Firestore
export default admin;