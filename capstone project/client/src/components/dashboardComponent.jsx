
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function DashboardComponent() {
    const [medicines, setMedicines] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    const fetchMedicines = async () => {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login to view your medicines.');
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

        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    const getMedicineCategory = (medicine) => {
        if (medicine.status === 'Taken') return 'Taken';

        const medicineDate = new Date(medicine.date);
        const today = new Date(currentTime);

        medicineDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (medicineDate < today) return 'Missed';
        if (medicineDate > today) return 'Upcoming';

        return 'Today';
    };

    const getMedicineLabel = (medicine) => {
        const category = getMedicineCategory(medicine);

        if (category !== 'Today') return category;

        const [hours, minutes] = medicine.time.split(':').map(Number);
        const scheduledTime = new Date(currentTime);

        scheduledTime.setHours(hours, minutes, 0, 0);

        return currentTime >= scheduledTime ? 'Due Now' : 'Upcoming';
    };

    // Sort by date and then scheduled time
    const sortMedicines = (list) => {
        return [...list].sort((a, b) => {
            const dateDifference =
                new Date(a.date).setHours(0, 0, 0, 0) -
                new Date(b.date).setHours(0, 0, 0, 0);

            if (dateDifference !== 0) return dateDifference;

            return a.time.localeCompare(b.time);
        });
    };

    const todayCount = medicines.filter(medicine => {
        const medicineDate = new Date(medicine.date);
        const today = new Date(currentTime);

        medicineDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        return medicineDate.getTime() === today.getTime();
    }).length;

    const summary = [
        {
            title: 'Total Medicines',
            count: medicines.length,
            color: 'blue',
            icon: '▤'
        },
        {
            title: "Today's Medicines",
            count: todayCount,
            color: 'teal',
            icon: '▦'
        },
        {
            title: 'Due Now',
            count: medicines.filter(medicine =>
                medicine.status === 'Pending' &&
                getMedicineLabel(medicine) === 'Due Now'
            ).length,
            color: 'red',
            icon: '◷'
        },
        {
            title: 'Upcoming',
            count: medicines.filter(medicine =>
                medicine.status === 'Pending' &&
                getMedicineLabel(medicine) === 'Upcoming'
            ).length,
            color: 'purple',
            icon: '◴'
        },
        {
            title: 'Missed',
            count: medicines.filter(medicine =>
                getMedicineCategory(medicine) === 'Missed'
            ).length,
            color: 'orange',
            icon: '!'
        },
        {
            title: 'Taken',
            count: medicines.filter(medicine =>
                medicine.status === 'Taken'
            ).length,
            color: 'green',
            icon: '✓'
        }
    ];

    const markAsTaken = async (id) => {
        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/medicines/${id}/taken`,
                {
                    method: 'PATCH',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Unable to update medicine.');
            }

            await fetchMedicines();

        } catch (error) {
            setError(error.message);
        }
    };

    const renderMedicines = (category) => {
        const filteredMedicines = sortMedicines(
            medicines.filter(
                medicine => getMedicineCategory(medicine) === category
            )
        );

        if (filteredMedicines.length === 0) {
            return (
                <div className="empty-medicines">
                    <span>▤</span>
                    <p>No medicines found.</p>
                </div>
            );
        }

        return filteredMedicines.map(medicine => {
            const label = getMedicineLabel(medicine);

            return (
                <div className="medicine-card" key={medicine._id}>
                    <div className="medicine-card-top">
                        <div className="medicine-symbol">M</div>

                        <div className="medicine-info">
                            <h5>{medicine.medicineName}</h5>
                            <span>{medicine.dosage}</span>
                        </div>

                        <span className={`status-pill status-${label.toLowerCase().replace(' ', '-')}`}>
                            {label}
                        </span>
                    </div>

                    <div className="medicine-details">
                        <div>
                            <span className="detail-label">DATE</span>
                            <strong>
                                {new Date(medicine.date).toLocaleDateString()}
                            </strong>
                        </div>

                        <div>
                            <span className="detail-label">TIME</span>
                            <strong>{medicine.time}</strong>
                        </div>

                        <div>
                            <span className="detail-label">DOSAGE</span>
                            <strong>{medicine.dosage}</strong>
                        </div>
                    </div>

                    {medicine.notes && (
                        <div className="medicine-notes">
                            <strong>Notes:</strong> {medicine.notes}
                        </div>
                    )}

                    {medicine.status === 'Pending' && (
                        <div className="medicine-actions">
                            <button
                                className="btn-mark-taken"
                                onClick={() => markAsTaken(medicine._id)}
                            >
                                ✓ Mark as Taken
                            </button>

                            <Link
                                to={`/edit-medicine/${medicine._id}`}
                                className="btn-edit-medicine"
                            >
                                Edit Medicine
                            </Link>
                        </div>
                    )}
                </div>
            );
        });
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                Loading your medicines...
            </div>
        );
    }

    return (
        <div className="dashboard-page">

            <div className="dashboard-heading">
                <div>
                    <span className="dashboard-eyebrow">
                        YOUR PERSONAL HEALTH SPACE
                    </span>

                    <h2>Medicine Dashboard</h2>

                    <p>Stay organised and keep track of your daily medicine schedule.</p>
                </div>

                <Link to="/add-medicine" className="dashboard-add-button">
                    + Add Medicine
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="summary-heading">
                <div>
                    <h4>Overview</h4>
                    <p>Your medicine activity at a glance</p>
                </div>
            </div>

            <div className="summary-grid">
                {summary.map((item) => (
                    <div
                        className={`summary-card summary-${item.color}`}
                        key={item.title}
                    >
                        <div className="summary-card-top">
                            <span>{item.title}</span>
                            <div className="summary-icon">{item.icon}</div>
                        </div>

                        <h2>{item.count}</h2>
                    </div>
                ))}
            </div>

            <section className="medicine-section">
                <div className="section-heading">
                    <div>
                        <h4>Today's Schedule</h4>
                        <p>Medicines scheduled for today</p>
                    </div>
                    <span className="section-count">
                        {todayCount} medicines
                    </span>
                </div>

                {renderMedicines('Today')}
            </section>

            <section className="medicine-section">
                <div className="section-heading">
                    <div>
                        <h4>Upcoming</h4>
                        <p>Your future medicine schedule</p>
                    </div>
                </div>

                {renderMedicines('Upcoming')}
            </section>

            <section className="medicine-section">
                <div className="section-heading">
                    <div>
                        <h4>Missed</h4>
                        <p>Pending medicines from previous dates</p>
                    </div>
                </div>

                {renderMedicines('Missed')}
            </section>

            <section className="medicine-section">
                <div className="section-heading">
                    <div>
                        <h4>Completed</h4>
                        <p>Medicines marked as taken</p>
                    </div>
                </div>

                {renderMedicines('Taken')}
            </section>

            <p className="dashboard-footer">
                MediCare Reminder · Learning Project
            </p>
        </div>
    );
}

export default DashboardComponent;
