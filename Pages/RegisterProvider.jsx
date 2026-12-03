import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const RegisterProvider = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                'http://localhost:3001/api/provider/signup',
                { username, password, email }
            );

            alert('Provider signup successful! ID: ' + res.data.userId);

        } catch (err) {
            alert('Signup failed! ' + (err.response?.data || err.message));
        }
    };

    return (
        <div className="register-provider">
            <div className="register-container">
                <h2>Registration</h2>
                <p>Create your account.</p>

                <form onSubmit={handleSignup}>
                    <label>Display Name</label>
                    <input
                        type="text"
                        placeholder="Enter display name"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Create Account</button>
                </form>

                <Link to="/login">
                    Already have an account? Log in
                </Link>
            </div>
        </div>
    );
};

export default RegisterProvider;
