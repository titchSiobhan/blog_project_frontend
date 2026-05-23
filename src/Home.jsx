import GetApi from './App';
import { useState } from 'react';
import { Outlet, Link } from 'react-router';

import { useContext } from 'react';
import { UserContext } from './context/userContext';
import Login from './login';
import SignUp from './signUp';

function Home({ user }) {
	const [openForm, setOpenForm] = useState(null);
    const token = localStorage.getItem('token');

	async function getuser() {
		const response = await fetch('https://top-blog-project-7mom.onrender.com/api/user', {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
			},
		});
		const data = await response.json();
		console.log(data);
	}

	function toggle(form) {
		setOpenForm((prev) => (prev === form ? null : form));
	}
	function signUp() {
		<SignUp />;
	}

	const { user: currentUser } = useContext(UserContext);
	return (
		<>
			<h1 className="title">Mini Press</h1>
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

			{currentUser ? (
				<p className='welcome'>Welcome, {currentUser.username}!</p>
			) : (
				<div className="accountLinks">
					
						  <div className="accountButtons">
        <button onClick={() => toggle('login')}>Login</button>
        <button onClick={() => toggle('signup')}>Sign Up</button>
    </div>

    <div className="forms">
        {openForm === 'login' && <Login />}
        {openForm === 'signup' && <SignUp />}
    </div>

				</div>
			)}
			
			<Outlet />
			<div className="postArea">
				<GetApi />
			</div>
		</>
	);
}

export default Home;
