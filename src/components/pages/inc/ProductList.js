import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Exemple de liste produits
const products = [
  { id: 4, image:"/images/product-4.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 6, image:"/images/product-6.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 7, image:"/images/product-7.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 8, image:"/images/product-8.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 9, image:"/images/product-9.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 10, image:"/images/product-10.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 11, image:"/images/product-11.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 12, image:"/images/product-12.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 13, image:"/images/product-13.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 14, image:"/images/product-14.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 15, image:"/images/product-15.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 16, image:"/images/product-16.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 17, image:"/images/product-17.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
];

export default function ProductList() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

    return (
      <div className="container-fluid products productList overflow-hidden" data-aos="fade-up" data-aos-delay="100" data-aos-duration="1200">
      <div className="container products-mini py-5">
        <div className="mx-auto text-center mb-5" style={{ maxWidth: "900px" }}>
          <h4 className="text-primary border-bottom border-primary border-2 d-inline-block p-2 title-border-radius">
            Products
          </h4>
          <h1 className="mb-0 display-3">All Product Items</h1>
        </div>

        {/* Carrousel */}
        <Slider {...settings}>
          {products.map((product) => (
            <div key={product.id} className="p-2">
              <div className="productImg-item products-mini-item border">
                <div className="row g-0">
                  <div className="col-5">
                    <div className="products-mini-img border-end h-100 position-relative">
                      <img
                        src={product.image}
                        className="img-fluid w-100 h-100"
                        alt={product.name}
                      />
                      <div className="products-mini-icon rounded-circle bg-primary position-absolute top-50 start-50 translate-middle">
                        <Link to={`/product/${product.id}`} className="text-decoration-none">
                          <i className="fa fa-eye fa-1x text-white"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-7">
                    <div className="products-mini-content p-3">
                      <Link 
                        to={`/category/${product.category}`} 
                        className="d-block mb-2 text-decoration-none text-dark"
                      >
                        {product.category}
                      </Link>
                      <Link 
                        to={`/product/${product.id}`} 
                        className="d-block h4 text-decoration-none text-dark"
                      >
                        {product.name}
                      </Link>
                      <del className="me-2 fs-5">${product.oldPrice}</del>
                      <span className="text-primary fs-5">${product.price}</span>
                    </div>
                  </div>
                </div>
                <div className="products-mini-add border p-3 d-flex justify-content-between align-items-center">
                  <Link
                    to={`/cart/add/${product.id}`}
                    className="btn btn-primary border-secondary rounded-pill py-2 px-4 text-decoration-none"
                  >
                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                  </Link>
                  <div className="d-flex">
                    <Link
                      to={`/compare/${product.id}`}
                      className="text-primary d-flex align-items-center justify-content-center me-3 text-decoration-none"
                    >
                      <span className="rounded-circle btn-sm-square border">
                        <i className="fas fa-random"></i>
                      </span>
                    </Link>
                    <Link
                      to={`/wishlist/${product.id}`}
                      className="text-primary d-flex align-items-center justify-content-center text-decoration-none"
                    >
                      <span className="rounded-circle btn-sm-square border">
                        <i className="fas fa-heart"></i>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
