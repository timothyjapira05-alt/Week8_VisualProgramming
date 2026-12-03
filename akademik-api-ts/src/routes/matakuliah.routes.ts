import { Router } from 'express';
import * as controller from '../controllers/matakuliah.controller';

const router = Router();

router.post('/', controller.create);
router.get('/', controller.list);
router.get('/:id/jadwal', controller.jadwal);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

export default router;
