import React from 'react';
import './Category.css';

const Category = () => {
    return (
        <div className="category-page">
            <div className="category-container">
                <div className="category-wrap">
                    {/* Breadcrumb */}
                    <div className="category-breadcrumb-list-inline">
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/products">Products</a></li>
                            <li><span>Sweater</span></li>
                        </ul>
                    </div>

                    <div className="category-heading">
                        <h1 className="category-title">Sweater</h1>
                    </div>

                    <div className="category-content"></div>

                    {/* Sidebar Filter */}
                    <div className="category-sidebar-filter">
                        <div className="category-wrap">
                            <a href="#0" className="category-close-trigger">
                                <i className="ri-close-line"></i>
                            </a>

                            <div className="category-sidebar-content">
                                <div className="category-side-title">Filter</div>

                                {/* Size Filter */}
                                <div className="category-widget">
                                    <div className="categorys-summary">
                                        <input type="checkbox" name="size" id="sizeFilter" />
                                        <label htmlFor="sizeFilter">
                                            <span>Size</span>
                                            <i className="ri-arrow-down-s-line"></i>
                                            <div className="category-accord-product-size">
                                                <div className="category-wrap">
                                                    <button>S</button>
                                                    <button>M</button>
                                                    <button>L</button>
                                                    <button>XL</button>
                                                    <button>XXL</button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Color Filter */}
                                <div className="category-widget">
                                    <div className="categorys-summary">
                                        <input type="checkbox" name="color" id="colorFilter" />
                                        <label htmlFor="colorFilter">
                                            <span>Color</span>
                                            <i className="ri-arrow-down-s-line"></i>
                                            <div className="category-accord-product-colors">
                                                <div className="category-wrap">
                                                    <button className="tosca"></button>
                                                    <button className="brown"></button>
                                                    <button className="ocean"></button>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Categories Filter */}
                                <div className="category-widget">
                                    <div className="categorys-summary">
                                        <input type="checkbox" name="category" id="categoriesFilter" />
                                        <label htmlFor="categoriesFilter">
                                            <span>Categories</span>
                                            <i className="ri-arrow-down-s-line"></i>
                                            <div className="category-accord-list-block">
                                                <ul className="category-wrapper-initial">
                                                    <li><a href="/">Active Wear</a></li>
                                                    <li><a href="/">Beauty</a></li>
                                                    <li><a href="/">Candles</a></li>
                                                    <li><a href="/">Hats</a></li>
                                                    <li><a href="/">Glasses</a></li>
                                                    <li><a href="/">Parfume</a></li>
                                                    <li><a href="/">Sweaters</a></li>
                                                    <li><a href="/">Tops</a></li>
                                                    <li><a href="/">Plants</a></li>
                                                    <li><a href="/">Sneakers</a></li>
                                                </ul>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Brands Filter */}
                                <div className="category-widget">
                                    <div className="categorys-summary">
                                        <input type="checkbox" name="brand" id="brandsFilter" />
                                        <label htmlFor="brandsFilter">
                                            <span>Brands</span>
                                            <i className="ri-arrow-down-s-line"></i>
                                            <div className="category-accord-list-block">
                                                <ul className="category-wrapper-initial">
                                                    <li><a href="/">Adidas</a></li>
                                                    <li><a href="/">Louis Vuiton</a></li>
                                                    <li><a href="/">Puma</a></li>
                                                    <li><a href="/">Reiss</a></li>
                                                    <li><a href="/">Mango</a></li>
                                                    <li><a href="/">Zara</a></li>
                                                    <li><a href="/">River Islands</a></li>
                                                    <li><a href="/">Top Shop</a></li>
                                                    <li><a href="/">Nike</a></li>
                                                    <li><a href="/">Reda Paula</a></li>
                                                </ul>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Price Filter */}
                                <div className="category-widget">
                                    <div className="category-summary">
                                        <label htmlFor=""><span>Price</span></label>
                                        <div className="category-range-track">
                                            <input type="range" value="25" min="0" max="500" step="1" readOnly />
                                        </div>
                                        <div className="category-price-range-grey-color">
                                            <span>$30</span>
                                            <span>$500</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="category-content">
                                    <div className="category-sorter">
                                        <a href="#0" className="category-menu-trigger"><i className="ri-filter-line"></i></a>
                                        <div className="category-left">
                                            <span className="category-grey-color">Showing 9 of 35 results</span>
                                        </div>
                                        <div className="category-right">
                                            <div className="category-sort-list">
                                                <div className="category-wrap">
                                                    <div className="category-opt-trigger">
                                                        <span className="value">Default Sorting</span>
                                                        <i className="ri-arrow-down-s-line"></i>
                                                    </div>
                                                </div>
                                                <ul>
                                                    <li><a className="active" href="#0">Default Sorting</a></li>
                                                    <li><a href="#0">Popular</a></li>
                                                    <li><a href="#0">Rating</a></li>
                                                    <li><a href="#0">Latest</a></li>
                                                    <li><a href="#0">Price: low to high</a></li>
                                                    <li><a href="#0">Price: high to low</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="category-list-inline">
                                            <ul>
                                                <li><a href=""><i className="ri-pause-mini-line"></i></a></li>
                                                <li><a href=""><i className="ri-list-check-2"></i></a></li>
                                                <li><a href=""><i className="ri-layout-grid-line"></i></a></li>
                                                <li><a href=""><i className="ri-layout-grid-line"></i></a></li>
                                                <li><a href=""><i className="ri-layout-masonry-line"></i></a></li>
                                               
                                            </ul>
                                        </div>
                                        <div className="category-dotgrid">
                                            <div className="button"><a className="category-primary-btn" href="">Load More</a></div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Category;
