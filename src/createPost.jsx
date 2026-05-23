import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

function CreatePost() {
const token = localStorage.getItem('token');
const [title, setTitle] = useState('');
const [blogPost, setBlogPost] = useState('');
const navigate = useNavigate();
async function handleSubmit(event) {
    event.preventDefault();
    const response = await fetch('https://top-blog-project-7mom.onrender.com/api/create-post', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({blogPost, title})
    })
    const data = await response.json();
    console.log(data);
}
    return (
        <>
        <h1 className='title'>Create Post</h1>
        <nav>
				<ul>
					<li>
						<Link to="/">Home</Link>
					</li>
					<li>
						<Link to="/profile">Profile</Link>
					</li>
					<li>
						<Link to="/createpost">Create Post</Link>
					</li>
					<li>
						<button
							onClick={() => {
								localStorage.removeItem('token');
								navigate('/');
							}}
						>
							Logout
						</button>
					</li>
				</ul>
			</nav>
        
        <h2 className="welcome">New post</h2>
        <form onSubmit={handleSubmit} className='createPostForm'>
<span>
            <label htmlFor='title'>Title:</label>
            <input type='text' id='title' name='title' required value={title} onChange={(e) => setTitle(e.target.value)} />
            <label htmlFor='blogPost'>Post:</label>
            <textarea id='blogPost' name='blogPost' required value={blogPost} onChange={(e) => setBlogPost(e.target.value)}></textarea>
            <button type='submit'>Create Post</button>
            </span>
        </form>
        </>
    )
}

export default CreatePost