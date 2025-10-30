import { useState, useEffect } from "react";
import ky from "ky";

interface PostsProps {
  id: number;
  body: string;
  title: string;
}

function App() {
  const [posts, setPosts] = useState<PostsProps[]>([]);
  const [visiblePost, setVisiblePost] = useState<PostsProps[]>([]);

  useEffect(() => {
    ky("https://jsonplaceholder.typicode.com/posts")
      .json<PostsProps[]>()
      .then((response) => setPosts(response));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisiblePost((visiblePost) => {
        const nextIndex = visiblePost.length;
        if (nextIndex < posts.length) {
          return [...visiblePost, posts[nextIndex]];
        } else {
          clearInterval(interval);
        }
        return visiblePost;
      });
    }, 50);
    return () => {
      clearInterval(interval);
    };
  }, [posts]);

  return (
    <>
      {visiblePost.map((post) => (
        <div className="post" key={post.id}>
          <h2 className="title">{post.title}</h2>
          <p className="text">{post.body}</p>
        </div>
      ))}
    </>
  );
}

export default App;
