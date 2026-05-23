import { useState, useEffect } from 'react';
import { useContext } from 'react';
import { UserContext } from './context/userContext';
import { useParams } from 'react-router';

import { Link } from 'react-router';

function GetProfile() {
	const { user: currentUser } = useContext(UserContext);
	const [posts, setPosts] = useState([]);
	const token = localStorage.getItem('token');
	const postId = useParams();
	console.log('posts', posts);

	useEffect(() => {
		if (!currentUser) return;
		async function getPosts() {
			const response = await fetch('https://top-blog-project-7mom.onrender.com/api/posts', {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			const posts = await response.json();
			setPosts(posts);
		}
		getPosts();
	}, [currentUser]);

	async function publish(postId) {
		console.log(postId);
		await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}/publish`, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
		});
		setPosts((prev) =>
			prev.map((post) =>
				post.id === postId ? { ...post, isPublished: true } : post,
			),
		);
	}

	async function drafts(postId) {
		await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}/draft`, {
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
		});
		setPosts((prev) =>
			prev.map((post) =>
				post.id === postId ? { ...post, isPublished: false } : post,
			),
		);
	}

	async function deletePost(postId) {
		await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}/delete`, {
			method: 'DELETE',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
		});
		setPosts((prev) => prev.filter((post) => post.id !== postId));
	}

	if (currentUser === null) {
		return (
			<>
				<h1 className="title">Profile</h1>
				<nav>
					<ul>
						<li>
							<Link to="/">Home</Link>
						</li>
						
						
					</ul>
				</nav>

				<h2 className="welcome">
					Please log in. <Link to="/">Home</Link>
				</h2>
			</>
		);
	}

	return (
		<>
			<h1 className="title">Profile</h1>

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
								window.location.reload();
							}}
						>
							Logout
						</button>
					</li>
				</ul>
			</nav>

			{currentUser ? (
				<p className="welcome">Welcome, {currentUser.username}!</p>
			) : (
				<p>
					Please log in. <Link to="/login">Login</Link>
				</p>
			)}

			{currentUser && posts.length > 1 ? (
				<div className="postArea">
					<h2>Your Posts</h2>

					<div>
						{posts.map((post) => (
							<div key={post.id} className="post">
								<div>
									<h2>{post.title}</h2>
									<p>{post.blogPost}</p>
								</div>

								<div className="btns">
									<button
										onClick={() =>
											(window.location.href = `/post/${post.id}/edit`)
										}
									>
										Edit
									</button>
									<button onClick={() => deletePost(post.id)}>Delete</button>

									{post.isPublished ? (
										<button onClick={() => drafts(post.id)}>Unpublish</button>
									) : (
										<button onClick={() => publish(post.id)}>Publish</button>
									)}
								</div>
							</div>
						))}
					</div>
				</div>
			) : (
				<p className='attention'>
					You have no posts.  <Link to="/createpost"> Create one!</Link>
				</p>
			)}
		</>
	);
}

export default GetProfile;
