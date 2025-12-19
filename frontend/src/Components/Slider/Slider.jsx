import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "./Slider.css";

import slider_01 from "../../assets/slider_01.jpg";
import slider_02 from "../../assets/slider_02.jpg";
import slider_03 from "../../assets/slider_03.jpg";

const Slider = () => {
  const slides = [
    { img: slider_01, price: "$49", title: "Feel the Tosca Color", discount: 20, link: "#" },
    { img: slider_02, price: "$59", title: "New Summer Vibes", discount: 15, link: "#" },
    { img: slider_03, price: "$39", title: "Classic Elegance", discount: 30, link: "#" },
  ];

  return (
    <div className="sliderbox">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        loop
        speed={1000}
        autoplay={{ delay: 4000, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="slide-content"
              style={{ backgroundImage: `url(${slide.img})` }}
              aria-label={slide.title}
            >
              <div className="slide-overlay">
                <div className="slide-info">
                  <h1 className="title">{slide.title}</h1>
                  <div className="price-discount">
                    <span className="price">{slide.price}</span>
                    {slide.discount && <span className="discount">-{slide.discount}% OFF</span>}
                  </div>
                  <a href={slide.link} className="primary-btn">
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
