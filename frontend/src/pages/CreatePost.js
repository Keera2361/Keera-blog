import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function CreatePost() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState('');
    const [imageMode, setImageMode] = useState('url');
    const [category, setCategory] = useState('');
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await axios.get(`${API_BASE}/api/categories`);
                setCategories(res.data || []);
                if (res.data?.length) {
                    setCategory(res.data[0]._id);
                }
            } catch (err) {
                console.error(err);
                setMessage('Failed to load categories.');
            }
        };

        loadCategories();
    }, []);

    const handleImageFile = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    };

    async function submit(e) {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            setMessage('Login first to create a post.');
            return;
        }
        if (!category) {
            setMessage('Please select a category.');
            return;
        }

        try {
            await axios.post(`${API_BASE}/api/posts`, {
                title,
                content,
                image,
                category,
                author: 'Keera'
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('Post created successfully.');
            setTitle('');
            setContent('');
            setImage('');
        } catch (err) {
            console.error(err);
            setMessage(err.response?.data?.message || err.message || 'Failed to create post.');
        }
    }

    return <main className="container my-5">
        <div className="row justify-content-center">
            <div className="col-lg-8">
                <div className="card p-4">
                    <h2>Create Post</h2>
                    {message && <div className="alert alert-info">{message}</div>}
                    <form onSubmit={submit}>
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Content</label>
                            <textarea className="form-control" rows="5" value={content} onChange={e => setContent(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Image source</label>
                            <div className="d-flex gap-2 mb-2">
                                <button
                                    type="button"
                                    className={`btn btn-outline-secondary ${imageMode === 'url' ? 'active' : ''}`}
                                    onClick={() => setImageMode('url')}
                                >
                                    Use URL
                                </button>
                                <button
                                    type="button"
                                    className={`btn btn-outline-secondary ${imageMode === 'upload' ? 'active' : ''}`}
                                    onClick={() => setImageMode('upload')}
                                >
                                    Upload File
                                </button>
                            </div>
                            {imageMode === 'url' ? (
                                <input
                                    className="form-control"
                                    placeholder="Image URL"
                                    value={image}
                                    onChange={e => setImage(e.target.value)}
                                />
                            ) : (
                                <input
                                    className="form-control"
                                    type="file"
                                    accept="image/*"
                                    onChange={e => handleImageFile(e.target.files?.[0])}
                                />
                            )}
                            {image && <div className="mt-3">
                                <label className="form-label">Preview</label>
                                <img src={image} alt="Preview" className="img-fluid rounded" style={{ maxHeight: '260px', objectFit:'cover' }} />
                                <div className="form-text">Uploaded images are saved as data URLs in this demo.</div>
                            </div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                                <option value="">Select category</option>
                                {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                            </select>
                        </div>
                        <button className="btn btn-primary" type="submit">Create Post</button>
                    </form>
                </div>
            </div>
        </div>
    </main>
}