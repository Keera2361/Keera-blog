import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Post from "../components/Post";
import axios from 'axios';
import categoriesData from '../data/categoriesData.json';
import postsData from '../data/postsData.json';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function PostList() {
    const [posts, setPosts] = useState(postsData);
    const [categories, setCategories] = useState(categoriesData);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadRemoteData = async () => {
            try {
                const [postsRes, categoriesRes] = await Promise.all([
                    axios.get(`${API_BASE}/api/posts`),
                    axios.get(`${API_BASE}/api/categories`),
                ]);

                setPosts(postsRes.data || postsData);
                setCategories(categoriesRes.data || categoriesData);
            } catch (err) {
                console.warn('Backend unavailable, using local sample data.', err);
                setError('Showing sample content from local data. Start backend to load real posts.');
            }
        };

        loadRemoteData();
    }, []);

    return <>

	<main>
		<div className="container mt-4">
			<div className="row">
				<div className="col-lg-8">
					<h1 className="mb-4">Latest Posts</h1>

					{JSON.parse(localStorage.getItem('user') || 'null')?.role === 'admin' && <div className="mb-3 text-end"><a className="btn btn-primary" href="/admin">Manage Posts</a></div>}

					{
                        posts.length > 0 ? posts.map((post) => <Post key={post._id} post={post} />) : <h3>No posts available</h3>
                    }
					

				</div>
				<div className="col-lg-4">
					<div className="card mb-4">
						<div className="card-body">
							<h5 className="card-title">About Me</h5>
							<p className="card-text">Hi, I'm Keera — a writer and developer sharing insights on web development, design, and best practices.</p>
						</div>
					</div>

					<div className="card mb-4">
						<div className="card-body">
							<h5 className="card-title">Categories</h5>
							<ul className="list-group">
								{Array.isArray(categories)
								? categories.map(category => <li key={category.slug || category.name} className="list-group-item"><Link to={`/category/${category.slug}`} className="text-black">{category.name}</Link></li>)
								: <li className="list-group-item">No categories available</li>}
							</ul>
						</div>
					</div>
				</div>
			</div>
        </div>
	</main>

    </>
}