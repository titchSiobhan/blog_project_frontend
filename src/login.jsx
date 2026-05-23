import { useState, useContext } from 'react'
import { Link } from "react-router";
import { UserContext } from './context/userContext';



function Login() {
    const [userEmail, setUserEmail] = useState('')
    const [password, setPassword] = useState('');

    
  
    const {setUser} = useContext(UserContext)
    async function handleSubmit(event) {
        event.preventDefault()
        const response = await fetch('https://top-blog-project-7mom.onrender.com/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userEmail, password }),
        })
        const data = await response.json()
        if (!response.ok) {
            
            console.error('Login failed:', data.error);
            return;
        }
    
        localStorage.setItem('token', data.token)
        
 
        setUser(data.user)

    }


    return (
      
        <form onSubmit={handleSubmit} >
            {userEmail === '' && <p className="alert">Please enter your email</p>}
            {password === '' && <p className="alert">Please enter your password</p>}
            

        <label htmlFor="userEmail">Email:</label>
        <input type="text" id="userEmail" name="userEmail" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        </form>
    )
}

export default Login