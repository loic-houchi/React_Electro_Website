import React from "react";
import { Link } from "react-router-dom";

// Exemple de données produits (à adapter)
const products = [
  { id: 3, image: "/images/product-3.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 4, image: "/images/product-4.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 5, image: "/images/product-5.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 6, image: "/images/product-6.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 7, image: "/images/product-7.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
  { id: 11, image: "/images/product-11.png", name: "Apple iPad Mini G2356", category: "SmartPhone", oldPrice: 1250, price: 1050 },
];

/**
 * Animation professionnelle AOS appliquée :
 * - zoom-in sur le titre principal
 * - fade-up sur la liste de produits
 * - fade-right sur les images
 * - effet en cascade avec data-aos-delay
 * - durée personnalisée avec data-aos-duration
 */
export default function BestsellerProducts() {
  return (
    <div className="container-fluid products pb-5" data-aos="fade-up" data-aos-delay="100" data-aos-duration="1200">
      <div className="container products-mini py-5">
        <div className="mx-auto text-center mb-5" style={{ maxWidth: "700px" }}>
          <h4 className="text-primary mb-4 border-bottom border-primary border-2 d-inline-block p-2 title-border-radius" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1200">
            Bestseller Products
          </h4>
          <p className="mb-0" data-aos="fade-up" data-aos-delay="300" data-aos-duration="1000">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, asperiores ducimus sint quos tempore officia similique quia? Libero, pariatur consectetur?
          </p>
        </div>

        <div className="row g-4" data-aos="fade-up" data-aos-delay="400" data-aos-duration="1000">
          {products.map((product, idx) => (
            <div key={product.id} className="col-md-6 col-lg-6 col-xl-4" data-aos="fade-up" data-aos-delay={500 + idx * 100} data-aos-duration="900">
              <div className="products-mini-item border">
                <div className="row g-0">
                  <div className="col-5">
                    <div className="products-mini-img border-end h-100 position-relative" data-aos="fade-right" data-aos-delay={600 + idx * 100} data-aos-duration="900">
                      <img src={product.image} className="img-fluid w-100 h-100" alt={product.name} />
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
                      <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                    </Link>
                    <Link 
                      to={`/wishlist/${product.id}`} 
                      className="text-primary d-flex align-items-center justify-content-center text-decoration-none"
                    >
                      <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
