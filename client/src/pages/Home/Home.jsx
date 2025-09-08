//homepage
// import Header from "../components/Header";
import { useEffect } from "react";
import Post from "../../components/Post/Post";
import './Home.css'
import { useState } from "react";

function App() {
  // const [count, setCount] = useState(0)

  const [posts,setPosts]= useState([]);

  useEffect(()=>{
   fetch('http://localhost:4000/post').then(response=>{
    response.json().then(posts=>{
      setPosts(posts);
    })
   })
  },[])

  return (
    <main>
      {/* <Post />
      <Post />
      <Post /> */}
      {posts.length > 0 && posts.map(post=>(
        <Post {...post}/>
      ))}
    </main>
  );
}

export default App;
