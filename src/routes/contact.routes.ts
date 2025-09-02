// /src/routes/contact.routes.ts
import express from 'express';
import { getContacts } from '../controllers/contact.controller';
import { addContacts } from '../controllers/contact.controller';
import { verifyToken } from '../middleware/auth.middleware'; // Jika perlu verifikasi token

console.log('✅ contact.routes.ts file is loaded!'); // <-- TAMBAHKAN INI

const router = express.Router();

router.get('/get-contacts', getContacts);
router.post('/add-contacts', addContacts);
// If you want to protect the addContact route with verifyToken middleware, use the following line instead:
// router.post('/', verifyToken, addContacts); // Protect POST /api/contacts

export default router;
