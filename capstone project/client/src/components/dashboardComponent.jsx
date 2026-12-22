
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


    // Chart 1: medication adherence among medicines with a resolved outcome.
    // Pending future/today medicines are excluded so they do not lower adherence.
    const takenCount = medicines.filter(
        medicine => medicine.status === 'Taken'
    ).length;

    const missedCount = medicines.filter(
        medicine => medicine.status === 'Pending' &&
            getMedicineCategory(medicine) === 'Missed'
    ).length;

    const resolvedCount = takenCount + missedCount;
    const adherencePercent = resolvedCount
        ? Math.round((takenCount / resolvedCount) * 100)
        : 0;

    // Chart 2: today's scheduled medicines grouped by time of day.
    const getDateKey = (value) => {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '';
        date.setHours(0, 0, 0, 0);
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    };

    const todayDateKey = getDateKey(currentTime);

    const todaysScheduledMedicines = medicines.filter(
        medicine => getDateKey(medicine.date) === todayDateKey
    );

    const scheduleDistribution = [
        {
            label: 'Morning',
            timeRange: 'Before 12 PM',
            count: todaysScheduledMedicines.filter(medicine => {
                const hour = Number(String(medicine.time || '').split(':')[0]);
                return Number.isFinite(hour) && hour < 12;
            }).length,
            color: 'morning'
        },
        {
            label: 'Afternoon',
            timeRange: '12 PM – 5 PM',
            count: todaysScheduledMedicines.filter(medicine => {
                const hour = Number(String(medicine.time || '').split(':')[0]);
                return Number.isFinite(hour) && hour >= 12 && hour < 17;
            }).length,
            color: 'afternoon'
        },
        {
            label: 'Night',
            timeRange: '5 PM onwards',
            count: todaysScheduledMedicines.filter(medicine => {
                const hour = Number(String(medicine.time || '').split(':')[0]);
                return Number.isFinite(hour) && hour >= 17 && hour <= 23;
            }).length,
            color: 'night'
        }
    ];

    const scheduleMax = Math.max(
        1,
        ...scheduleDistribution.map(item => item.count)
    );

    // Chart 3: current medicine outcome categories.
    // Pending excludes overdue medicines, which are counted as Missed.
    const statusBreakdown = [
        {
            label: 'Taken',
            count: takenCount,
            color: 'taken'
        },
        {
            label: 'Missed',
            count: missedCount,
            color: 'missed'
        },
        {
            label: 'Pending',
            count: medicines.filter(medicine =>
                medicine.status === 'Pending' &&
                getMedicineCategory(medicine) !== 'Missed'
            ).length,
            color: 'pending'
        }
    ];

    const statusTotal = statusBreakdown.reduce(
        (total, item) => total + item.count,
        0
    );
    const statusMax = Math.max(1, ...statusBreakdown.map(item => item.count));

    // Chart 4: number of medicines scheduled on each of the last seven days.
    const weeklySchedule = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(currentTime);
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() - (6 - index));
        const dateKey = getDateKey(date);

        return {
            label: date.toLocaleDateString(undefined, { weekday: 'short' }),
            dateLabel: date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
            count: medicines.filter(medicine =>
                getDateKey(medicine.date) === dateKey
            ).length
        };
    });
    const weeklyMax = Math.max(1, ...weeklySchedule.map(item => item.count));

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

            <section className="statistics-section">
                <div className="statistics-heading">
                    <div>
                        <h4>Medicine Statistics</h4>
                        <p>Track your medication consistency and daily schedule</p>
                    </div>
                </div>

                <div className="statistics-grid">
                    <div className="statistics-card adherence-chart-card">
                        <div className="statistics-card-heading">
                            <div>
                                <h5>Medication Adherence</h5>
                                <p>Percentage of completed medicines among completed and missed doses</p>
                            </div>
                            <span className="chart-period">Overall</span>
                        </div>

                        <div className="adherence-chart-content">
                            <div
                                className={`adherence-gauge ${resolvedCount === 0 ? 'adherence-gauge-empty' : ''}`}
                                style={resolvedCount ? {
                                    background: `conic-gradient(#20a77a 0% ${adherencePercent}%, #e8eef3 ${adherencePercent}% 100%)`
                                } : undefined}
                                role="img"
                                aria-label={`Medication adherence is ${adherencePercent} percent, based on ${takenCount} taken and ${missedCount} missed medicines`}
                            >
                                <div className="adherence-gauge-center">
                                    <strong>{adherencePercent}%</strong>
                                    <span>Adherence</span>
                                </div>
                            </div>

                            <div className="adherence-summary">
                                <div className="adherence-summary-item">
                                    <span><i className="legend-dot legend-taken"></i>Completed</span>
                                    <strong>{takenCount}</strong>
                                </div>
                                <div className="adherence-summary-item">
                                    <span><i className="legend-dot legend-missed"></i>Missed</span>
                                    <strong>{missedCount}</strong>
                                </div>
                                <p>
                                    {resolvedCount === 0
                                        ? 'Your adherence score will appear after a medicine is completed or missed.'
                                        : `${resolvedCount} medicines have a completed or missed outcome.`}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="statistics-card schedule-chart-card">
                        <div className="statistics-card-heading">
                            <div>
                                <h5>Medicine Schedule Distribution</h5>
                                <p>Today's medicines grouped by scheduled time</p>
                            </div>
                            <span className="chart-period">Today</span>
                        </div>

                        <div className="schedule-chart">
                            {scheduleDistribution.map(item => (
                                <div className="schedule-chart-row" key={item.label}>
                                    <div className="schedule-chart-label">
                                        <div>
                                            <strong>{item.label}</strong>
                                            <span>{item.timeRange}</span>
                                        </div>
                                        <strong>{item.count}</strong>
                                    </div>
                                    <div
                                        className="schedule-bar-track"
                                        role="img"
                                        aria-label={`${item.label}: ${item.count} medicines`}
                                    >
                                        <div
                                            className={`schedule-bar-fill schedule-bar-${item.color}`}
                                            style={{
                                                width: `${(item.count / scheduleMax) * 100}%`
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="schedule-chart-total">
                                <span>Total scheduled today</span>
                                <strong>{todaysScheduledMedicines.length}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="statistics-card status-chart-card">
                        <div className="statistics-card-heading">
                            <div>
                                <h5>Medicine Status Breakdown</h5>
                                <p>How your medicines are currently categorised</p>
                            </div>
                            <span className="chart-period">Overall</span>
                        </div>

                        <div className="status-chart">
                            {statusBreakdown.map(item => (
                                <div className="status-chart-row" key={item.label}>
                                    <div className="status-chart-label">
                                        <span>
                                            <i className={`legend-dot legend-${item.color}`}></i>
                                            {item.label}
                                        </span>
                                        <strong>{item.count}</strong>
                                    </div>
                                    <div
                                        className="status-bar-track"
                                        role="img"
                                        aria-label={`${item.label}: ${item.count} medicines`}
                                    >
                                        <div
                                            className={`status-bar-fill status-bar-${item.color}`}
                                            style={{ width: `${(item.count / statusMax) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="schedule-chart-total">
                                <span>Total medicines</span>
                                <strong>{statusTotal}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="statistics-card weekly-chart-card">
                        <div className="statistics-card-heading">
                            <div>
                                <h5>7-Day Medicine Schedule Trend</h5>
                                <p>Number of medicines scheduled on each day</p>
                            </div>
                            <span className="chart-period">Last 7 days</span>
                        </div>

                        <div className="weekly-chart">
                            {weeklySchedule.map(item => (
                                <div className="weekly-chart-column" key={item.dateLabel}>
                                    <strong className="weekly-chart-count">{item.count}</strong>
                                    <div className="weekly-bar-track" role="img" aria-label={`${item.label}, ${item.dateLabel}: ${item.count} scheduled medicines`}>
                                        <div
                                            className="weekly-bar-fill"
                                            style={{ height: `${(item.count / weeklyMax) * 100}%` }}
                                        />
                                    </div>
                                    <span className="weekly-chart-day">{item.label}</span>
                                    <small>{item.dateLabel}</small>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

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
