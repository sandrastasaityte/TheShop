import React from 'react';
import './Blog.css';
import blog_01 from '../../assets/blog_01.jpg';
import blog_02 from '../../assets/blog_02.jpg';
import blog_03 from '../../assets/blog_03.jpg';

const blogs = [
  { id: 1, category: "Hoodie", title: "What is easier knitting or crocheting?", img: blog_01, link: "" },
  { id: 2, category: "Jacket", title: "Top 5 winter jacket trends", img: blog_02, link: "" },
  { id: 3, category: "Shoes", title: "How to style sneakers in 2025", img: blog_03, link: "" },
];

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
              <a href={blog.link}>
                <img src={blog.img} alt={blog.title} />
              </a>
            </div>
            <div className="blog-info">
              <a href={blog.link} className="blog-category">{blog.category}</a>
              <h3 className="blog-title-item">
                <a href={blog.link}>{blog.title}</a>
              </h3>
             
            </div>
            <a href="" className="blog-read-more">Read More →</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
