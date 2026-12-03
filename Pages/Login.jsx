import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:3001/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                if (!data.token || !data.userId) {
                    setError('Login response is missing your token or user ID.');
                    return;
                }

                localStorage.setItem('token', data.token);

                localStorage.setItem('user', JSON.stringify({
                    userId: data.userId,
                    username: data.username
                }));

                navigate('/homeprovider');

            } else {
                setError(data.message || data.error || 'Invalid username or password.');
            }

        } catch (err) {
            console.error('Login error:', err);
            setError('Server error. Please try again later.');
        }
    };

    return (
        <div className="ngilo-user">
            <div className="user-login">
                <h2>Log In</h2>

                <form onSubmit={handleLogin}>
                    <label>Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button className="user-btn" type="submit">
                        Log In
                    </button>
                </form>

                {error && (
                    <p style={{ color: 'red' }}>{error}</p>
                )}

                <Link to="/register-provider">Create an account</Link>
            </div>
        </div>
    );
};

export default Login;
