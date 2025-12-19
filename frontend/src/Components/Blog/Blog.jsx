import React from 'react';
import { Link } from 'react-router-dom';
import blogs from './BlogData';
import './Blog.css';

const Blog = () => {
  return (
    <div className='blog-container'>
      <div className="blog-heading">
        <h2 className="blog-title">From the Blog</h2>
      </div>

      <div className="blog-grid">
        {blogs.map(blog => (
          <div className="blog-item" key={blog.id}>
            <div className="blog-thumbnail">
              <Link to={`/blog/${blog.id}`}>
                <img src={blog.img} alt={blog.title} />
              </Link>
            </div>
            <div className="blog-info">
              <span className="blog-category">{blog.category}</span>
              <h3 className="blog-title-item">
                <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
              </h3>
            </div>
            <Link to={`/blog/${blog.id}`} className="blog-read-more">Read More →</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
