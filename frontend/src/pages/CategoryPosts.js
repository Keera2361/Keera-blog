import { useEffect, useState } from "react";
import Post from "../components/Post";
import { useParams } from "react-router-dom";
import categoriesData from '../data/categoriesData.json';
import postsData from '../data/postsData.json';

export default function CategoryPosts() {
    const [posts, setPosts] = useState([]);
    const [category, setCategory] = useState(null);
    const { slug } = useParams();

    useEffect(() => {
        const selectedCategory = categoriesData.find(cat => cat.slug === slug);
        setCategory(selectedCategory || null);
        setPosts(selectedCategory ? postsData.filter(post => post.category === selectedCategory.name) : []);
    }, [slug]);

    if (!category) {
        return <main className="container mt-4"><p className="text-danger">Category not found.</p></main>;
    }

    return <>

    <main>
        <div className="container mt-4">
            <div className="row">
                <div className="col-lg-8">
                    <h1 className="mb-4">{category.name}</h1>
                    <p>{category.description}</p>

                    {
                        posts.length > 0 ? posts.map((post) => <Post key={post._id} post={post} />) : <h3>No posts available</h3>
                    }
                </div>
            </div>
        </div>
    </main>

    </>
}