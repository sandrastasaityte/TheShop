import React from 'react';
import { useParams, Link } from 'react-router-dom';
import blogs from './BlogData';

const BlogPage = () => {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) return <div style={{ padding: "20px" }}>Blog not found. <Link to="/">← Back</Link></div>;

  const relatedBlogs = blogs.filter(b => b.id !== blog.id);

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", lineHeight: "1.6" }}>
      <div style={{ marginBottom: "20px" }}>
        <img src={blog.img} alt={blog.title} style={{ width: "100%", borderRadius: "10px" }} />
      </div>
      <h1>{blog.title}</h1>
      <p style={{ whiteSpace: "pre-line" }}>{blog.content}</p>

      <div style={{ marginTop: "40px" }}>
        <h3>Related Blogs</h3>
        <ul>
          {relatedBlogs.map(rb => (
            <li key={rb.id}><Link to={`/blog/${rb.id}`}>{rb.title}</Link></li>
          ))}
        </ul>
      </div>

      <Link to="/" style={{ display: "inline-block", marginTop: "20px" }}>← Back to Home</Link>
    </div>
  );
};

export default BlogPage;
