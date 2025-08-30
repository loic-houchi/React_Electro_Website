import React from "react";
import { Link } from "react-router-dom";

const ProductsOffer = () => {
  const linkStyle = {
    textDecoration: "none",
    color: "inherit"
  };

/**
 * Animation professionnelle AOS appliquée :
 * - fade-down sur le conteneur principal
 * - fade-left et fade-right sur les offres
 * - effet en cascade avec data-aos-delay
 * - durée personnalisée avec data-aos-duration
 */
  return (
    <>
      {/* Products Offer Start */}
   <div className="container-fluid bg-light py-5" data-aos="fade-down" data-aos-delay="100" data-aos-duration="1200">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
              <Link
                to="/category/camera" // Remplace par ton chemin
                className="d-flex align-items-center justify-content-between border bg-white rounded p-4"
                style={linkStyle}
              >
                <div>
                  <p className="text-muted mb-3">Find The Best Camera for You!</p>
                  <h3 className="text-warning">Smart Camera</h3>
                  <h1 className="display-3 text-danger mb-0">
                    40% <span className="text-warning fw-normal">Off</span>
                  </h1>
                </div>
                <img src="/images/product-1.png" className="img-fluid" alt="" />
              </Link>
            </div>

            <div className="col-lg-6 wow fadeInRight" data-wow-delay="0.3s">
              <Link
                to="/category/watch" // Remplace par ton chemin
                className="d-flex align-items-center justify-content-between border bg-white rounded p-4"
                style={linkStyle}
              >
                <div>
                  <p className="text-muted mb-3">Find The Best Watches for You!</p>
                  <h3 className="text-warning">Smart Watch</h3>
                  <h1 className="display-3 text-danger mb-0">
                    20% <span className="text-warning fw-normal">Off</span>
                  </h1>
                </div>
                <img src="/images/product-2.png" className="img-fluid" alt="" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Products Offer End */}
    </>
  );
};

export default ProductsOffer;
