import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router";
import './index.css'
import Home from './Home'
import Login from './login'
import GetProfile  from './Profile';
import CreatePost from './createPost';
import EditPost from './editPost';
import SignUp from './signUp';
import SinglePost from './singlePost';
import { UserProvider } from './context/userContext';

const router = createBrowserRouter([
  {path: "/", element: <Home />},
  {path: "/login", element: <Login />},
  {path: "/signup", element: <SignUp />},
  {path: "/profile", element: <GetProfile />},
  {path: "/createpost", element: <CreatePost />},
  {path: "/post/:postId/edit", element: <EditPost />},
  {path: "/post/:postId", element: <SinglePost />}
])

createRoot(document.getElementById('root')).render(
  <UserProvider>
    <RouterProvider router={router} />
  </UserProvider>,
)

