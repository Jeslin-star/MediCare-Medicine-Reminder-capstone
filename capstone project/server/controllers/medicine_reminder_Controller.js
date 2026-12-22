
import Medicine from '../models/medicine_remain_system.js';

// Add Medicine
export const addMedicine = async (req, res) => {
    try {
        const {
            medicineName,
            dosage,
            date,
            time,
            notes
        } = req.body;

        if (!medicineName || !dosage || !date || !time) {
            return res.status(400).json({
                success: false,
                message: 'Please provide medicine name, dosage, date, and time.'
            });
        }

        const medicine = await Medicine.create({
            medicineName,
            dosage,
            date,
            time,
            notes,
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            message: 'Medicine added successfully.',
            medicine
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Medicines of Logged-in User
export const getMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find({
            user: req.user._id
        }).sort({ date: 1, time: 1 });

        res.status(200).json({
            success: true,
            count: medicines.length,
            medicines
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Medicine
export const getMedicineById = async (req, res) => {
    try {
        const medicine = await Medicine.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: 'Medicine not found.'
            });
        }

        res.status(200).json({
            success: true,
            medicine
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid medicine ID.'
        });
    }
};


// Update Medicine
export const updateMedicine = async (req, res) => {
    try {
        const {
            medicineName,
            dosage,
            date,
            time,
            notes
        } = req.body;

        const medicine = await Medicine.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: 'Medicine not found.'
            });
        }

        if (medicineName !== undefined) medicine.medicineName = medicineName;
        if (dosage !== undefined) medicine.dosage = dosage;
        if (date !== undefined) medicine.date = date;
        if (time !== undefined) medicine.time = time;
        if (notes !== undefined) medicine.notes = notes;

        await medicine.save();

        res.status(200).json({
            success: true,
            message: 'Medicine updated successfully.',
            medicine
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Medicine
export const deleteMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: 'Medicine not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Medicine deleted successfully.'
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid medicine ID.'
        });
    }
};


// Mark Medicine as Taken
export const markMedicineTaken = async (req, res) => {
    try {
        const medicine = await Medicine.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: 'Medicine not found.'
            });
        }

        medicine.status = 'Taken';
        await medicine.save();

        res.status(200).json({
            success: true,
            message: 'Medicine marked as Taken.',
            medicine
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid medicine ID.'
        });
    }
};
