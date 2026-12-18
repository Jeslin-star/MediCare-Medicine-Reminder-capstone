
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginComponent() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            navigate('/dashboard');

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-brand">
                <div className="auth-brand-icon">M</div>
                <div>
                    <h3>MediCare</h3>
                    <span>MEDICINE REMINDER</span>
                </div>
            </div>

            <div className="auth-card">

                <div className="auth-card-icon">M</div>

                <div className="auth-card-heading">
                    <span>WELCOME BACK</span>
                    <h2>Login to MediCare</h2>
                    <p>
                        Sign in to manage your medicine reminders.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="auth-form-group">
                        <label htmlFor="loginEmail">Email Address</label>
                        <input
                            id="loginEmail"
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="loginPassword">Password</label>
                        <input
                            id="loginPassword"
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-submit-button"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login to Account'}
                    </button>

                </form>

                <div className="auth-switch">
                    Don't have an account?
                    <Link to="/register"> Create Account</Link>
                </div>

            </div>

            <p className="auth-footer">
                MediCare Reminder · Learning Project
            </p>

        </div>
    );
}

export default LoginComponent;
