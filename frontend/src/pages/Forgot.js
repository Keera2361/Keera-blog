import { useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Forgot(){
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');
    const [sent, setSent] = useState(false);
    const [showPasswordField, setShowPasswordField] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    async function submit(e){
        e.preventDefault();
        try{
            const res = await axios.post(`${API_BASE}/api/auth/forgot`, { email });
            setToken(res.data.resetToken);
            setSent(true);
        }catch(err){ alert(err.response?.data?.message || err.message) }
    }

    return <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card p-3">
                    <h4>Forgot Password</h4>
                    {!sent && <form onSubmit={submit}>
                        <div className="mb-3"><label>Email</label><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} /></div>
                        <p className="text-muted">Enter the email address for your account. A reset link or token will be sent to that email.</p>
                        <button className="btn btn-primary">Send reset token</button>
                    </form>}
                    {sent && <div>
                        <p className="text-success">Check your email for password reset instructions.</p>
                        <p>If this is a demo, use the token below on the Reset Password page.</p>
                        <pre>{token}</pre>
                        <p><a href="/reset">Go to Reset Password</a></p>
                    </div>}
                </div>
            </div>
        </div>
    </div>
}
