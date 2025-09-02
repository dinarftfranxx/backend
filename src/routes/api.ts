// /src/routes/api.ts
import express from 'express';
import contactRouter from "./contact.routes";
import joinUsRouter from "./joinUs.routes";

const router = express.Router();


router.use("/contact", contactRouter)
router.use("/joinUs", joinUsRouter)

export default router;
