import { createContext, use, useEffect, useState } from "react";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  async function authFetch(url, options ={}) {
    const token = localStorage.getItem("token");
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...( options.headers || {}),
      }
  })  
  if (response.status === 401) {
      localStorage.removeItem("token");
      setUser(null);
      throw new Error("Unauthorized");
    }
    return response;
    }

    // validate token on app load
    useEffect(() => {
     async function validateToken() {
    const token = localStorage.getItem("token");
    if(!token) return;
    try {
        const response = await authFetch("https://top-blog-project-7mom.onrender.com/api/me");
        const data = await response.json();

        // FIX: unwrap the user object
        setUser({ ...data.user, token });
      } catch (err) {
        localStorage.removeItem("token");
        setUser(null);
      }
    }

  validateToken();
    }, [])
 



  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
