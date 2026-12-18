
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function RegisterComponent() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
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

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/register',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        password: formData.password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed.');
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

            <div className="auth-card register-card">

                <div className="auth-card-icon">M</div>

                <div className="auth-card-heading">
                    <span>GET STARTED</span>
                    <h2>Create Your Account</h2>
                    <p>
                        Register to manage your medicine reminders.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="auth-form-group">
                        <label htmlFor="registerName">Full Name</label>
                        <input
                            id="registerName"
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="registerEmail">Email Address</label>
                        <input
                            id="registerEmail"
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
                        <label htmlFor="registerPassword">Password</label>
                        <input
                            id="registerPassword"
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="8"
                            autoComplete="new-password"
                            required
                        />
                        <small className="password-hint">
                            Password must contain at least 8 characters.
                        </small>
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            className="form-control"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-submit-button"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <div className="auth-switch">
                    Already have an account?
                    <Link to="/login"> Login Here</Link>
                </div>

            </div>

            <p className="auth-footer">
                MediCare Reminder · Learning Project
            </p>

        </div>
    );
}

export default RegisterComponent;
