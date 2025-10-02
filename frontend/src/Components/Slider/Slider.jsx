import React, { useState, useEffect } from 'react';
import './Slider.css';
import slider_01 from '../../assets/slider_01.jpg';
import slider_02 from '../../assets/slider_02.jpg';
import slider_03 from '../../assets/slider_03.jpg';

const slides = [
  { img: slider_01, price: '$49', title: 'Feel the tosca color' },
  { img: slider_02, price: '$59', title: 'New summer vibes' },
  { img: slider_03, price: '$39', title: 'Classic elegance' },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // 4 seconds per slide
    return () => clearInterval(interval);
  }, []);

  return (
    <div className='sliderbox'>
      <div
        className='wrap'
        style={{ transform: `translateX(-${current * 100}%)`, transition: 'transform 0.8s ease-in-out' }}
      >
        {slides.map((slide, index) => (
          <div className='item' key={index}>
            <div className='image'>
              <div className='ob-cover'>
                <img src={slide.img} alt={`Slide ${index + 1}`} />
              </div>
              <div className='title-info'>
                <span className='price'>{slide.price}</span>
                <h3 className='title'>{slide.title}</h3>
                <div className='button'>
                  <a href='#' className='primary-btn'>Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
