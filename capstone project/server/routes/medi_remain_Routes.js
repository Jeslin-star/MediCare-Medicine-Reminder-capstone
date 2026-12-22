
import express from 'express';

import protect from '../middleware/authMiddleware.js';

import {
    addMedicine,
    getMedicines,
    getMedicineById,
    updateMedicine,
    deleteMedicine,
    markMedicineTaken
} from '../controllers/medicine_reminder_Controller.js';

const router = express.Router();

// Get all medicines
router.get('/', protect, getMedicines);

// Add a medicine
router.post('/', protect, addMedicine);

// Get one medicine
router.get('/:id', protect, getMedicineById);

// Update a medicine
router.put('/:id', protect, updateMedicine);

// Delete a medicine
router.delete('/:id', protect, deleteMedicine);

// Mark medicine as Taken
router.patch('/:id/taken', protect, markMedicineTaken);

export default router;
