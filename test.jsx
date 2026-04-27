import React, { useState, useEffect } from "react";

function Posts() {
  // State to store posts
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Side effect: fetch data when component mounts
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        setPosts(data.slice(0, 5)); // store first 5 posts
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []); // empty dependency array = runs once on mount

  return (
    <div>
      <h1>Posts</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        posts.map(post => (
          <div key={post.id} style={{ marginBottom: "10px" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Posts;