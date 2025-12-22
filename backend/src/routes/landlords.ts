import { Router } from 'express';
import { landlordController } from '../controllers/landlordController';

const router = Router();

router.get('/', landlordController.getAll);
router.get('/by-name/:name/properties', landlordController.getPropertiesByName);
router.get('/:id', landlordController.getById);
router.post('/', landlordController.create);
router.put('/:id', landlordController.update);
router.delete('/:id', landlordController.delete);

export default router;

