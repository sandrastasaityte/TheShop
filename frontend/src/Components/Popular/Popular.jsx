import React, { useState, useRef, useEffect } from "react";
import "./Popular.css";

// Import all 17 fashion images
import fashion1 from "../../assets/fashion1.jpg";
import fashion2 from "../../assets/fashion2.jpg";
import fashion3 from "../../assets/fashion3.jpg";
import fashion4 from "../../assets/fashion4.jpg";
import fashion5 from "../../assets/fashion5.jpg";
import fashion6 from "../../assets/fashion6.jpg";
import fashion7 from "../../assets/fashion7.jpg";
import fashion8 from "../../assets/fashion8.jpg";
import fashion9 from "../../assets/fashion9.jpg";
import fashion10 from "../../assets/fashion10.jpg";
import fashion11 from "../../assets/fashion11.jpg";
import fashion12 from "../../assets/fashion12.jpg";
import fashion13 from "../../assets/fashion13.jpg";
import fashion14 from "../../assets/fashion14.jpg";



const images = [
  fashion1, fashion2, fashion3, fashion4, fashion5, fashion6, fashion7, fashion8, fashion9,
  fashion10, fashion11, fashion12, fashion13, fashion14
];

const Popular = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const scrollRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, offsetWidth, scrollWidth } = scrollRef.current;
        const scrollStep = 220;
        if (scrollLeft + offsetWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: scrollStep, behavior: "smooth" });
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -220, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 220, behavior: "smooth" });
  };

  return (
    <div className="popular-container">
      <div className="popular-wrap">
        <h2 className="popular-title">Popular Fashion Photos</h2>

        <div className="popular-carousel-wrapper">
          <button className="scroll-btn left" onClick={scrollLeft}>&lt;</button>

          <div className="popular-carousel" ref={scrollRef}>
            {images.map((img, idx) => (
              <div className="popular-item" key={idx}>
                <img
                  src={img}
                  alt={`Fashion ${idx + 1}`}
                  onClick={() => setSelectedImg(img)}
                  className="popular-carousel-img"
                />
              </div>
            ))}
          </div>

          <button className="scroll-btn right" onClick={scrollRight}>&gt;</button>
        </div>
      </div>

      {selectedImg && (
        <div className="popular-modal" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="Selected Fashion" className="popular-modal-img" />
        </div>
      )}
    </div>
  );
};

export default Popular;
