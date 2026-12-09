import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Lock,
    Phone,
    Eye,
    EyeOff
} from 'lucide-react';

import './register.css';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [message, setMessage] = useState('');

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setMessage('Passwords do not match!');
            return;
        }

        if (!/^[0-9]{10}$/.test(formData.phone)) {
            setMessage('Please enter a valid 10-digit phone number.');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const email = formData.email.trim().toLowerCase();

        const emailExists = users.some(
            user => user.email.toLowerCase() === email
        );

        if (emailExists) {
            setMessage('An account with this email already exists.');
            return;
        }

        const newUser = {
            name: formData.name.trim(),
            email,
            phone: formData.phone,
            password: formData.password
        };

        users.push(newUser);

        localStorage.setItem('users', JSON.stringify(users));

        navigate('/login', {
            state: {
                message: 'Account created successfully! Please login.'
            }
        });
    }

    return (
        <main className="register-page">
            <div className="register-container">

                <div className="register-heading">
                    <div className="register-icon">
                        <UserRound size={28} />
                    </div>

                    <h2>Create Account</h2>
                    <p>Join ShopEase and discover amazing products.</p>
                </div>

                {message && (
                    <div className="register-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="register-input">
                        <UserRound size={18} />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input">
                        <Phone size={18} />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            pattern="[0-9]{10}"
                            maxLength="10"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-input">
                        <Lock size={18} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Create Password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />}
                        </button>
                    </div>

                    <div className="register-input">
                        <Lock size={18} />
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            {showConfirmPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />}
                        </button>
                    </div>

                    <button type="submit" className="register-submit">
                        Create Account
                    </button>

                </form>

                <div className="register-switch">
                    Already have an account?
                    <Link to="/login">Login</Link>
                </div>

            </div>
        </main>
    );
}

export default Register;
