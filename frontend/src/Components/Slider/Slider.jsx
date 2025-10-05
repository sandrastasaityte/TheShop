import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import slider_01 from "../../assets/slider_01.jpg";
import slider_02 from "../../assets/slider_02.jpg";
import slider_03 from "../../assets/slider_03.jpg";

const slides = [
  { img: slider_01, price: "$49", title: "Feel the tosca color", discount: 20 },
  { img: slider_02, price: "$59", title: "New summer vibes", discount: 15 },
  { img: slider_03, price: "$39", title: "Classic elegance", discount: 30 },
];

const Slider = () => {
  return (
    <div className="sliderbox">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="slide-content">
              <img src={slide.img} alt={slide.title} className="slide-image" />
              <div className="slide-info">
                <span className="price">{slide.price}</span>
                <h2 className="title">{slide.title}</h2>
                {slide.discount && (
                  <span className="discount">-{slide.discount}% OFF</span>
                )}
                <a href="#" className="primary-btn">Buy Now</a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
