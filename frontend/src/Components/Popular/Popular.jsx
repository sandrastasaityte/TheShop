import React from 'react';
import './Popular.css';
import ig_01 from '../../assets/ig_01.jpg';
import ig_02 from '../../assets/ig_02.jpg';
import ig_03 from '../../assets/ig_03.jpg';
import ig_04 from '../../assets/ig_04.jpg';
import ig_05 from '../../assets/ig_05.jpg';

const Popular = () => {
  return (
    <div className='popular-container'>
      <div className="popular-wrap">
        <div className="popular-heading">
          <h2 className="popular-title">Popular Instagram Photos</h2>
        </div>

        <div className="popular-dotgrid-scrollto">
          <div className="popular-wrapper">
            {[ig_01, ig_02, ig_03, ig_04, ig_05].map((img, idx) => (
              <div className="popular-item" key={idx}>
                <div className="popular-dot-image">
                  <img src={img} alt={`Instagram ${idx + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popular;
