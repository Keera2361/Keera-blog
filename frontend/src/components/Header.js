import {Link, useNavigate} from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    const userData = JSON.parse(localStorage.getItem('user') || 'null');
    const isAdmin = userData && userData.role === 'admin';

    function handleLogout(){
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    }

    return <header>
            <nav className="navbar navbar-expand-lg navbar-dark keera-navbar">
                <div className="container">
                    <Link className="navbar-brand" to={"/"}>Keera Blog</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/posts">Posts</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/create-post">Create Post</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                            {isAdmin && <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>}
                            {!userData && <li className="nav-item"><Link className="nav-link" to="/auth">Login</Link></li>}
                            {userData && <>
                                <li className="nav-item"><Link className="nav-link" to="/change-password">Change Password</Link></li>
                                <li className="nav-item"><button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button></li>
                            </>}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
}