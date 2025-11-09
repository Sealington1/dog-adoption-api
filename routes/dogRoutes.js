import express from 'express';
import { auth } from '../middlewares/auth.js';
import { createDog, adoptDog, removeDog, listMyRegisteredDogs, listMyAdoptedDogs } from '../controllers/dogController.js';

const router = express.Router();

router.post('/', auth, createDog);
router.post('/:id/adopt', auth, adoptDog);
router.delete('/:id', auth, removeDog);
router.get('/mine', auth, listMyRegisteredDogs);
router.get('/adopted/mine', auth, listMyAdoptedDogs);

export default router;
