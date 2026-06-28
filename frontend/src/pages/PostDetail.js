import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import postsData from '../data/postsData.json';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function PostDetail() {
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        const localPost = postsData.find(p => p._id === id);
        if (localPost) {
            setPost(localPost);
            setIsLoading(false);
            return;
        }

        const fetchPost = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await axios.get(`${API_BASE}/api/posts/${id}`);
                setPost(response.data);
            } catch (err) {
                console.error('Error fetching post:', err);
                setError('Failed to load post. Make sure the backend is running on http://localhost:5000.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (isLoading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    if (!post) {
        return <p>No post found.</p>;
    }
    const createdAt = post.createdAt || post.date || post.publishedAt;
    const dateValue = createdAt ? new Date(createdAt) : null;
    const formattedDate = dateValue && !Number.isNaN(dateValue.getTime())
        ? Intl.DateTimeFormat('en-US', {
            month:'long',
            day:"numeric",
            year: "numeric"
        }).format(dateValue)
        : 'Unknown date';

    return <main className="container my-4">
        <div className="row">
            <article className="col-lg-8">
                <h2 className="blog-post-title">{post.title}</h2>
                <p className="blog-post-meta">{formattedDate} by <span>{post.author}</span></p>

                <img className="mb-3" src={post.image} alt="" />
                <div className="blog-post-content">
                    <p>{post.content}</p>
                </div>
            </article>

        </div>
    </main>
}