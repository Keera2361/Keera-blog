import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Auth(){
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('info');
    const navigate = useNavigate();

    async function submit(e){
        e.preventDefault();
        setMessage('');
        setMessageType('info');
        try{
            const url = `${API_BASE}/api/auth/${isLogin ? 'login' : 'register'}`;
            const payload = isLogin ? { email, password } : { email, password, username };
            const res = await axios.post(url, payload);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setMessage(isLogin ? 'Login successful. Redirecting...' : 'Registration successful. Redirecting...');
            setMessageType('success');
            setTimeout(() => navigate('/'), 800);
        }catch(err){
            setMessage(err.response?.data?.message || 'Invalid credentials. Please try again.');
            setMessageType('danger');
        }
    }

    return <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-body">
                        <h3>{isLogin ? 'Login' : 'Register'}</h3>
                        {message && <div className={`alert alert-${messageType} page-alert`} role="alert">{message}</div>}
                        <form onSubmit={submit}>
                            {!isLogin && <div className="mb-3"><label className="form-label">Username</label><input className="form-control" value={username} onChange={e=>setUsername(e.target.value)} /></div>}
                            <div className="mb-3"><label className="form-label">Email</label><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} /></div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <div className="input-group">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        className="form-control"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => setShowPassword(prev => !prev)}
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>
                            <div className="mb-3">
                                <a href="/forgot">Forgot password?</a>
                            </div>
                            <button className="btn btn-primary" type="submit">{isLogin ? 'Login' : 'Register'}</button>
                            <button type="button" className="btn btn-link" onClick={_=>setIsLogin(!isLogin)}>{isLogin ? 'Create account' : 'Already have account?'}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
}
