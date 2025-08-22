import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { createEvent, getEvents, getEventById, updateEvent, deleteEvent } from '../controllers/event.controller.js';

const router = Router();

router.use(protect);

router.post('/', createEvent);
router.get('/', getEvents);
router.get('/:id', getEventById);
router.patch('/:id', updateEvent);
router.delete('/:id', deleteEvent);

export default router;
