import { Link } from "react-router";
import { use, useContext, useEffect, useState } from "react";
import { UserContext } from "./context/userContext";
import { useParams } from "react-router";


function SinglePost() {
    const { postId, commentId } = useParams();
    const { user: currentUser } = useContext(UserContext);
    const [post, setPost] = useState(null);
	const [comment, setComment] = useState('');
	const token = localStorage.getItem('token');

   useEffect(() => {
  async function getSinglePost() {
    const response = await fetch(`https://top-blog-project-7mom.onrender.com/api/post/${postId}`);
    const data = await response.json();
    setPost(data);
	console.log(data)
  }

  getSinglePost();
}, [postId]);



async function handleCommentSubmit(event) {
	
		event.preventDefault();
		const commentPost = await fetch(`https://top-blog-project-7mom.onrender.com/api/comment/${postId}/add-comment`, {
			method: 'POST',
			headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`,
					},
			body: JSON.stringify({ comment }),
		});
		const data = await commentPost.json();
				
		setPost((prevPost) => ({
			...prevPost,
			post: {
				...prevPost.post,
				comments: [...prevPost.post.comments, data],
			},
		}));
						
}
		async function handleDelete(commentId) {
				const deleteComment = await fetch(`https://top-blog-project-7mom.onrender.com/api/comment/${postId}/${commentId}/delete`, {
					method: 'DELETE',
					headers: {
							'Content-Type': 'application/json',
							Authorization: `Bearer ${token}`,
							},
				});
				const data = await deleteComment.json();
				
				setPost((prevPost) => ({
					...prevPost,
					post: {
						...prevPost.post,
						comments: prevPost.post.comments.filter((comment) => comment.id !== commentId),
					},
				}));
					}
   
    return (
        <>
        <h1 className="title">Single Post</h1>
        <nav>
				<ul>
					<li>
						<Link to="/">Home</Link>
					</li>

					{currentUser && (
						<>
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
						</>
					)}
				</ul>
		</nav>

					

		{post?.post ? (
			<>
			<div className="singlePage">
			<div className="postSingle">
				<div className="content">
				<h2>{post.post.title}</h2>
				<p>{post.post.blogPost}</p>
				
				<p>Author: {post.post.author.username}</p>
				<p>{post.post.createdAt}</p>
				</div>
				<div className="comments">
					{post.post.comments.map((comment) => (
						<div key={comment.id} className="comment">
							<p>{comment.comment}</p>
							{currentUser?.username === comment.author?.username ? (
								<button onClick={() => handleDelete(comment.id)}>Delete</button>
							) : null}
						</div>
					))}
				</div>
			</div>

			{currentUser ? (
				
					<form
						onSubmit={handleCommentSubmit} className="commentForm">
					
						<textarea className="textarea" name="comment" placeholder="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />
						<button type="submit">Submit Comment</button>
					</form>
				
			) : ''}
			</div>
			</>
		): (<div>Loading...</div>)}
    </>
    )
}

export default SinglePost