import { Link } from "react-router";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "./context/userContext";
import { useParams } from "react-router";

function EditPost(post) {
    const { id: postId } = useParams();
    const { user: currentUser } = useContext(UserContext);
    const token = localStorage.getItem("token");
    const [title, setTitle] = useState('');
    const [blogPost, setBlogPost] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
      
        const response = await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}/edit`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ title, blogPost }),
        })
        const data = await response.json();
        console.log(data);
        if (response.ok) {
            window.location.href = "/profile";
        }
    }
useEffect(() => {
    async function getPost() {
        const response = await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}`);
        const data = await response.json();
        setTitle(data.title);
        setBlogPost(data.blogPost);
    }
    getPost();
}, [postId])

    return (
        <>
        <h1>Edit post {post.title}</h1>
         <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/profile">Profile</Link></li>
                <li><Link to="/createpost">Create Post</Link></li>
            </ul>
        </nav>
        <form onSubmit={handleSubmit}>
            <input type="text" name="title"   value={title} onChange={(e) => {
                setTitle(e.target.value)
            }}/>
            <textarea name="blogPost"  value={blogPost} onChange={(e) => {
                setBlogPost(e.target.value)
            }}></textarea>
            <button type="submit">Edit Post</button>
        </form>
        </>
    )
}

export default EditPost