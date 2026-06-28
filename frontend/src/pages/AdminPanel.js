import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function AdminPanel(){
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState('');
    const [imageMode, setImageMode] = useState('url');
    const [category, setCategory] = useState('');
    const [editingPostId, setEditingPostId] = useState(null);
    const [message, setMessage] = useState('');
    const token = localStorage.getItem('token');

    const loadData = async () => {
        try {
            const [postsRes, categoriesRes] = await Promise.all([
                axios.get(`${API_BASE}/api/posts`),
                axios.get(`${API_BASE}/api/categories`)
            ]);

            setPosts(postsRes.data || []);
            setCategories(categoriesRes.data || []);
            setCategory(prev => prev || (categoriesRes.data?.[0]?._id || ''));
        } catch (err) {
            console.error(err);
            setMessage('Unable to load posts or categories.');
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    const resetForm = () => {
        setTitle('');
        setContent('');
        setImage('');
        setImageMode('url');
        setEditingPostId(null);
        setMessage('');
        setCategory(categories?.[0]?._id || '');
    }

    const handleImageFile = (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    };

    async function submit(e){
        e.preventDefault();
        if(!token) {
            setMessage('Please login first to manage posts.');
            return;
        }
        if(!title || !content || !category) {
            setMessage('Title, content, and category are required.');
            return;
        }

        try{
            if(editingPostId){
                await axios.put(`${API_BASE}/api/posts/${editingPostId}`, { title, content, image, category, author: 'Keera' }, { headers: { Authorization: `Bearer ${token}` } });
                setMessage('Post updated successfully.');
            } else {
                await axios.post(`${API_BASE}/api/posts`, { title, content, image, category, author: 'Keera' }, { headers: { Authorization: `Bearer ${token}` } });
                setMessage('Post created successfully.');
            }
            resetForm();
            loadData();
        }catch(err){
            setMessage(err.response?.data?.message || err.message || 'Failed to save post.');
        }
    }

    async function deletePost(id){
        if(!window.confirm('Delete post?')) return;
        try{
            await axios.delete(`${API_BASE}/api/posts/${id}`, { headers: { Authorization: `Bearer ${token}` } });
            setMessage('Post deleted.');
            loadData();
        }catch(err){
            setMessage(err.response?.data?.message || err.message);
        }
    }

    function handleEdit(post){
        setEditingPostId(post._id);
        setTitle(post.title);
        setContent(post.content);
        setImage(post.image || '');
        setCategory(post.category || '');
        setMessage('Editing post. Update the fields and click Save.');
    }

    function cancelEdit(){
        resetForm();
        setMessage('Edit cancelled.');
    }

    const getCategoryName = (categoryId) => {
        return categories.find(cat => cat._id === categoryId)?.name || 'Unknown';
    }

    return <div className="container mt-4">
        <h2>Admin Panel</h2>
        {message && <div className="alert alert-info">{message}</div>}
        <div className="row">
            <div className="col-md-6">
                <div className="card p-4 mb-4">
                    <h4>{editingPostId ? 'Edit Post' : 'Create Post'}</h4>
                    <form onSubmit={submit}>
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input className="form-control" value={title} onChange={e=>setTitle(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Content</label>
                            <textarea className="form-control" rows={5} value={content} onChange={e=>setContent(e.target.value)} />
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
                                <input className="form-control" value={image} onChange={e=>setImage(e.target.value)} />
                            ) : (
                                <input className="form-control" type="file" accept="image/*" onChange={e=>handleImageFile(e.target.files?.[0])} />
                            )}
                            {image && <div className="mt-3">
                                <label className="form-label">Preview</label>
                                <img src={image} alt="Preview" className="img-fluid rounded" style={{ maxHeight: '220px', objectFit: 'cover' }} />
                                <div className="form-text">Local uploads are saved as data URLs in this demo.</div>
                            </div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select className="form-select" value={category} onChange={e=>setCategory(e.target.value)}>
                                <option value="">Select category</option>
                                {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                            </select>
                        </div>
                        <button className="btn btn-success me-2" type="submit">{editingPostId ? 'Save Changes' : 'Create Post'}</button>
                        {editingPostId && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>}
                    </form>
                </div>
            </div>
            <div className="col-md-6">
                <h4>Posts</h4>
                {posts.length === 0 && <p>No posts found.</p>}
                {posts.map(p => <div key={p._id} className="card mb-3 p-3">
                    <div className="d-flex justify-content-between align-items-start">
                        <div>
                            <strong>{p.title}</strong>
                            <div className="text-muted">Category: {getCategoryName(p.category)}</div>
                        </div>
                        <div>
                            <button className="btn btn-sm btn-secondary me-2" onClick={()=>handleEdit(p)}>Edit</button>
                            <button className="btn btn-sm btn-danger" onClick={()=>deletePost(p._id)}>Delete</button>
                        </div>
                    </div>
                </div>)}
            </div>
        </div>
    </div>
}
