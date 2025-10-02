import React from 'react';
import './ProductsGuide.css';
import guide_01 from '../../assets/guide_01.png';
import guide_02 from '../../assets/guide_02.png';
import guide_03 from '../../assets/guide_03.png';


const ProductsGuide = () => {
  const products = [
    { title: "The Blue Ocean MX", desc: "Lorem ipsum", img: guide_01 },
    { title: "The Red Sunset MX", desc: "Lorem ipsum", img: guide_02 },
    { title: "The Green Forest MX", desc: "Lorem ipsum", img: guide_03 },
  ];

  return (
    <div className='products-guide container'>
      <h2 className="title">Products Guide</h2>
      <div className="items-row">
        {products.map((product, index) => (
          <div className="item" key={index}>
            <div className="thumbnail">
              <img src={product.img} alt={product.title} />
            </div>
            <div className="info">
              <h3 className="item-title">{product.title}</h3>
              <p className="item-desc">{product.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsGuide;
