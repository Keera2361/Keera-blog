import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function ResetPassword(){
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    async function submit(e){
        e.preventDefault();
        if (password !== confirmPassword) {
            return alert('Passwords do not match');
        }

        try{
            await axios.post(`${API_BASE}/api/auth/reset`, { token, password });
            alert('Password reset successful');
            navigate('/auth');
        }catch(err){ alert(err.response?.data?.message || err.message) }
    }

    return <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card p-3">
                    <h4>Reset Password</h4>
                    <p className="text-muted">Enter the reset token you received by email and choose a new password.</p>
                    <form onSubmit={submit}>
                        <div className="mb-3"><label>Reset Token</label><input className="form-control" value={token} onChange={e=>setToken(e.target.value)} /></div>
                        <div className="mb-3">
                            <label>New Password</label>
                            <div className="input-group">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-control"
                                    value={password}
                                    onChange={e=>setPassword(e.target.value)}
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
                            <label>Confirm New Password</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                value={confirmPassword}
                                onChange={e=>setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <button className="btn btn-primary">Reset Password</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
}
