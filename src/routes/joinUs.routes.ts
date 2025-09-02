// /src/routes/joinUs.routes.ts
import Express from 'express';
import { getJoinUs } from '../controllers/joinUs.controller';
import { addJoinUs } from '../controllers/joinUs.controller';

const router = Express.Router();

router.get('/get-join-us', getJoinUs);
router.post('/add-join-us', addJoinUs);

export default router;
