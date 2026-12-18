
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function MedicineComponent() {
    const [medicines, setMedicines] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchMedicines = async () => {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login first.');
            }

            const response = await fetch(
                'http://localhost:5000/api/medicines',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to fetch medicines.');
            }

            setMedicines(data.medicines);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedicines();
    }, []);

    const deleteMedicine = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this medicine?'
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/medicines/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to delete medicine.');
            }

            setMedicines(previousMedicines =>
                previousMedicines.filter(medicine => medicine._id !== id)
            );

        } catch (error) {
            setError(error.message);
        }
    };

    if (loading) {
        return (
            <div className="medicines-loading">
                Loading your medicines...
            </div>
        );
    }

    return (
        <div className="my-medicines-page">

            <div className="my-medicines-heading">
                <div>
                    <span className="medicines-eyebrow">
                        YOUR MEDICINE COLLECTION
                    </span>

                    <h2>My Medicines</h2>

                    <p>
                        View and manage all your saved medicine schedules.
                    </p>
                </div>

                <Link
                    to="/add-medicine"
                    className="medicines-add-button"
                >
                    + Add Medicine
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="medicines-list-heading">
                <div>
                    <h4>Medicine Records</h4>
                    <p>
                        {medicines.length} {medicines.length === 1 ? 'record' : 'records'} available
                    </p>
                </div>
            </div>

            {medicines.length === 0 ? (
                <div className="medicines-empty-state">
                    <div className="empty-medicine-icon">+</div>

                    <h4>No Medicines Yet</h4>

                    <p>
                        You haven't added any medicines. Start by adding your
                        first medicine record.
                    </p>

                    <Link
                        to="/add-medicine"
                        className="medicines-add-button"
                    >
                        + Add Your First Medicine
                    </Link>
                </div>
            ) : (
                <div className="medicines-grid">

                    {medicines.map(medicine => (
                        <div
                            className="my-medicine-card"
                            key={medicine._id}
                        >
                            <div className="my-medicine-card-top">

                                <div className="my-medicine-symbol">
                                    M
                                </div>

                                <div className="my-medicine-title">
                                    <h5>{medicine.medicineName}</h5>
                                    <span>{medicine.dosage}</span>
                                </div>

                                <span
                                    className={
                                        medicine.status === 'Taken'
                                            ? 'medicine-status taken-status'
                                            : 'medicine-status pending-status'
                                    }
                                >
                                    {medicine.status}
                                </span>

                            </div>

                            <div className="my-medicine-details">

                                <div>
                                    <span>DATE</span>
                                    <strong>
                                        {new Date(medicine.date).toLocaleDateString()}
                                    </strong>
                                </div>

                                <div>
                                    <span>TIME</span>
                                    <strong>{medicine.time}</strong>
                                </div>

                            </div>

                            {medicine.notes && (
                                <div className="my-medicine-notes">
                                    <strong>Notes:</strong> {medicine.notes}
                                </div>
                            )}

                            <div className="my-medicine-actions">

                                <Link
                                    to={`/edit-medicine/${medicine._id}`}
                                    className="medicine-edit-button"
                                >
                                    Edit Medicine
                                </Link>

                                <button
                                    type="button"
                                    className="medicine-delete-button"
                                    onClick={() => deleteMedicine(medicine._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))}

                </div>
            )}

            <p className="my-medicines-footer">
                MediCare Reminder · Learning Project
            </p>

        </div>
    );
}

export default MedicineComponent;
