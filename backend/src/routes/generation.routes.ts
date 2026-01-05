import { Router } from 'express';
import { GenerationController } from '../controllers/generation.controller';

const router = Router();
const generationController = new GenerationController();

router.post('/generate', generationController.generate);

export default router;
