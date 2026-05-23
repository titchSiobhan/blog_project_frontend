import { useState, useEffect, useContext } from "react"
import {Link, useNavigate} from "react-router"

import { UserContext } from "./context/userContext"
import { useParams } from "react-router";


function GetApi() {
  const [data, setData] = useState(null)
const { postId } = useParams();
  const navigate = useNavigate();
  function sendToPost(postId) {
  
    console.log(postId)
    if (!postId) {
      return;
    } 
    navigate(`/post/${postId}`);
  }
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://top-blog-project-7mom.onrender.com/api/home")
      const data = await response.json()
      setData(data)
      console.log(data)
    }
    fetchData()
  }, [])

  if (!data) {
    return <div>Loading...</div>
  }
  console.log(data)
  return (
    <div>
      {data.length === 0 && <p>No posts available.</p>}
      {data.map((post) => (
        <div key={post.id} className="post" onClick={() => sendToPost(post.id) } >
          <div>
          <h2 >{post.title}</h2>
          <p>{post.blogPost}</p>
          <p>Author: {post.author.username}</p>
          </div>
        </div>
      ))}
    </div>
  )
 
}




export default GetApi