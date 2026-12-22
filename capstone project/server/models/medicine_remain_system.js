
import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
    medicineName: {
        type: String,
        required: true,
        trim: true
    },

    dosage: {
        type: String,
        required: true,
        trim: true
    },

    date: {
        type: Date,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    notes: {
        type: String,
        trim: true
    },

    status: {
        type: String,
        enum: ['Pending', 'Taken'],
        default: 'Pending'
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

const Medicine = mongoose.model('Medicine', medicineSchema);

export default Medicine;
