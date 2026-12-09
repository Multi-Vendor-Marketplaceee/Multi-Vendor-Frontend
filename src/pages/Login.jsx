import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';

import './Login.css';

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState(
        location.state?.message || ''
    );

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const user = users.find(
            item =>
                item.email.toLowerCase() === formData.email.trim().toLowerCase() &&
                item.password === formData.password
        );

        if (!user) {
            setMessage('Invalid email or password.');
            return;
        }

        const loggedInUser = {
            name: user.name,
            email: user.email,
            phone: user.phone
        };

        localStorage.setItem(
            'currentUser',
            JSON.stringify(loggedInUser)
        );

        // Notify Navbar that the user has logged in
        window.dispatchEvent(new Event('authUpdated'));

        // Navigate to the account dashboard
        navigate('/accounts');
    }

    return (
        <main className="login-page">
            <div className="login-container">

                <div className="login-heading">
                    <div className="login-icon">
                        <UserRound size={28} />
                    </div>

                    <h2>Welcome Back!</h2>
                    <p>Login to continue shopping with ShopEase.</p>
                </div>

                {message && (
                    <div className="login-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="login-input">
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

                    <div className="login-input">
                        <Lock size={18} />

                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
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

                    <div className="forgot-password">
                        <Link to="/forgot-password">
                            Forgot Password?
                        </Link>
                    </div>

                    <button type="submit" className="login-submit">
                        Login
                    </button>
                </form>

                <div className="login-switch">
                    Don't have an account?
                    <Link to="/register">Register</Link>
                </div>

            </div>
        </main>
    );
}

export default Login;
