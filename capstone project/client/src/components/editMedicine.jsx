
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

function EditMedicine() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        medicineName: '',
        dosage: '',
        date: '',
        time: '',
        notes: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Fetch medicine details
    useEffect(() => {
        const fetchMedicine = async () => {
            try {
                const token = localStorage.getItem('token');

                if (!token) {
                    throw new Error('Please login first.');
                }

                const response = await fetch(
                    `http://localhost:5000/api/medicines/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Unable to fetch medicine.');
                }

                const medicine = data.medicine;

                setFormData({
                    medicineName: medicine.medicineName,
                    dosage: medicine.dosage,
                    date: new Date(medicine.date).toISOString().slice(0, 10),
                    time: medicine.time,
                    notes: medicine.notes || ''
                });

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMedicine();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update medicine
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login first.');
            }

            const response = await fetch(
                `http://localhost:5000/api/medicines/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to update medicine.');
            }

            alert('Medicine updated successfully!');
            navigate('/dashboard');

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="medicine-form-loading">
                Loading medicine details...
            </div>
        );
    }

    return (
        <div className="medicine-form-page">

            <div className="medicine-form-card">

                <div className="medicine-form-heading">
                    <span>UPDATE YOUR SCHEDULE</span>
                    <h2>Edit Medicine</h2>
                    <p>Make changes to your saved medicine details.</p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="medicine-form-group">
                        <label htmlFor="medicineName">Medicine Name</label>
                        <input
                            id="medicineName"
                            type="text"
                            name="medicineName"
                            className="form-control"
                            value={formData.medicineName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="medicine-form-group">
                        <label htmlFor="dosage">Dosage</label>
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

                    <div className="medicine-form-group">
                        <label htmlFor="date">Date</label>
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

                    <div className="medicine-form-group">
                        <label htmlFor="time">Time</label>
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

                    <div className="medicine-form-group">
                        <label htmlFor="notes">Notes (Optional)</label>
                        <textarea
                            id="notes"
                            name="notes"
                            className="form-control"
                            rows="3"
                            placeholder="Add any additional notes..."
                            value={formData.notes}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="medicine-form-actions">

                        <button
                            type="submit"
                            className="medicine-submit-button"
                            disabled={saving}
                        >
                            {saving ? 'Updating...' : 'Update Medicine'}
                        </button>

                        <Link
                            to="/medicines"
                            className="medicine-cancel-button"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditMedicine;
