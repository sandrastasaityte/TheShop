import React from "react";
import "./About.css";

const About = () => {
  // Pick 3 unique random images from 17 banners
  const getRandomImages = () => {
    const images = Array.from({ length: 17 }, (_, i) => i + 1); // [1,2,...17]
    const selected = [];
    for (let i = 0; i < 3; i++) {
      const index = Math.floor(Math.random() * images.length);
      selected.push(images.splice(index, 1)[0]);
    }
    return selected;
  };

  const randomImages = getRandomImages();

  return (
    <div className="about-page">
      <section className="about-intro">
        <h1>About Us</h1>
        <p>
          Welcome to <strong>TheShop</strong> — your trusted online store for high-quality products 
          at affordable prices. We focus on delivering excellent customer service, fast shipping, 
          and a smooth shopping experience.
        </p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          To provide the best products at the best prices while creating a seamless shopping experience that delights our customers every time.
        </p>
      </section>

      <section className="about-vision">
        <h2>Our Vision</h2>
        <p>
          To become the leading online shopping destination recognized for quality, innovation, and outstanding customer service.
        </p>
      </section>

      <section className="about-values">
        <h2>Our Values</h2>
        <ul>
          <li>Customer Satisfaction – Everything we do is focused on our customers.</li>
          <li>Quality – We carefully select every product we sell.</li>
          <li>Trust – Transparent and honest business practices.</li>
          <li>Innovation – Constantly improving to serve you better.</li>
        </ul>
      </section>

      <section className="about-gallery">
        <h2>Discover Our Store</h2>
        <div className="gallery-images">
          {randomImages.map((num, index) => (
            <img
              key={index}
              src={`/images/banner${num}.jpg`}
              alt={`Banner ${num}`}
              className="about-img"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
