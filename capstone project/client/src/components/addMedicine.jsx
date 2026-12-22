
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddMedicine() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        medicineName: '',
        dosage: '',
        date: '',
        time: '',
        notes: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login first.');
            }

            const response = await fetch(
                'http://localhost:5000/api/medicines',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to add medicine.');
            }

            alert('Medicine added successfully!');
            navigate('/dashboard');

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-medicine-page">

            <div className="add-medicine-heading">
                <div>
                    <span className="add-medicine-eyebrow">
                        MEDICINE MANAGEMENT
                    </span>

                    <h2>Add New Medicine</h2>

                    <p>
                        Enter your medicine details to organise your schedule.
                    </p>
                </div>

                <Link to="/dashboard" className="back-dashboard-link">
                    ← Back to Dashboard
                </Link>
            </div>

            <div className="add-medicine-card">

                <div className="add-card-heading">
                    <div className="add-card-icon">+</div>

                    <div>
                        <h4>Medicine Details</h4>
                        <p>Complete the information below.</p>
                    </div>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="add-form-group">
                        <label htmlFor="medicineName">
                            Medicine Name
                        </label>

                        <input
                            id="medicineName"
                            type="text"
                            name="medicineName"
                            className="form-control"
                            placeholder="Enter medicine name"
                            value={formData.medicineName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label htmlFor="dosage">
                            Dosage
                        </label>

                        <input
                            id="dosage"
                            type="text"
                            name="dosage"
                            className="form-control"
                            placeholder="Example: 1 tablet"
                            value={formData.dosage}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-form-row">

                        <div className="add-form-group">
                            <label htmlFor="date">
                                Date
                            </label>

                            <input
                                id="date"
                                type="date"
                                name="date"
                                className="form-control"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="add-form-group">
                            <label htmlFor="time">
                                Time
                            </label>

                            <input
                                id="time"
                                type="time"
                                name="time"
                                className="form-control"
                                value={formData.time}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="add-form-group">
                        <label htmlFor="notes">
                            Notes <span>(Optional)</span>
                        </label>

                        <textarea
                            id="notes"
                            name="notes"
                            className="form-control"
                            rows="4"
                            placeholder="Add any additional notes..."
                            value={formData.notes}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="add-form-actions">

                        <Link
                            to="/dashboard"
                            className="cancel-medicine-button"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="save-medicine-button"
                            disabled={loading}
                        >
                            {loading ? 'Adding Medicine...' : '+ Add Medicine'}
                        </button>

                    </div>

                </form>
            </div>

            <p className="add-medicine-footer">
                MediCare Reminder · Learning Project
            </p>

        </div>
    );
}

export default AddMedicine;
