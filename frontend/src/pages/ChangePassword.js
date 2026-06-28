import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function ChangePassword(){
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    async function submit(e){
        e.preventDefault();
        try{
            await axios.put(`${API_BASE}/api/auth/change-password`, { currentPassword, newPassword }, { headers: { Authorization: `Bearer ${token}` } });
            alert('Password changed');
            navigate('/');
        }catch(err){ alert(err.response?.data?.message || err.message) }
    }

    return <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card p-3">
                    <h4>Change Password</h4>
                    <form onSubmit={submit}>
                        <div className="mb-3"><label>Current Password</label><input type="password" className="form-control" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} /></div>
                        <div className="mb-3"><label>New Password</label><input type="password" className="form-control" value={newPassword} onChange={e=>setNewPassword(e.target.value)} /></div>
                        <button className="btn btn-primary">Change Password</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
}
