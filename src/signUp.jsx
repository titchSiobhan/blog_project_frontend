import { useState } from 'react';
import { useContext } from "react";
import { UserContext } from "./context/userContext";
function SignUp() {
    const { setUser } = useContext(UserContext);
    const [formData, setFormData] = useState({
        username: '',
        firstName: '',
        lastName: '',
        userEmail: '',
        password: '',
        confirmPassword: ''
    });

    async function handleSubmit(e) {
        e.preventDefault();
        // Handle form submission logic here
        const response = await fetch('https://top-blog-project-7mom.onrender.com/api/sign-up', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        const data = await response.json();
if (!response.ok) {
            // Handle error response
            console.error('Signup failed');
            return;
        }

        if (data.token) {

        localStorage.setItem('token', data.token);
        }
        console.log(`Welcome ${data.user.username}`);
        setUser(data.user);
        
        
    }

    

    return (
        
        
        <form onSubmit={handleSubmit} >
            <label htmlFor="username">Username:</label>
            <input type="text" id="username" placeholder="Username" name="username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
            <label htmlFor="firstName">Name:</label>
            <input type="text" id="firstName" placeholder="Name" name="firstName" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
            <label htmlFor="lastName">Last Name:</label>
            <input type="text" id="lastName" placeholder="Last Name" name="lastName" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="Email" name="userEmail" value={formData.userEmail} onChange={(e) => setFormData({...formData, userEmail: e.target.value})} />
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" placeholder="Password" name="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
            <label htmlFor="confirmPassword">Confirm Password:</label>
            <input type="password" id="confirmPassword" placeholder="Confirm Password" name="confirmPassword" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
            {formData.password !== formData.confirmPassword && (
                <p className="alert">Passwords do not match</p>
            )}
            <button type="submit">Sign Up</button>
        </form>
        
    )
}

export default SignUp