import { useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

import AOS from "aos";
import "aos/dist/aos.css";

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // Style pour les liens
  const linkStyle = {
    textDecoration: "none",
    color: "inherit"
  };

  // Flèche précédente
  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        style={{
          position: "absolute",
          top: "50%",
          left: "15px",
          transform: "translate(0, -50%)",
          zIndex: 2,
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: "orange",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span style={{ color: "white", fontSize: "20px" }}>&#10094;</span>
      </div>
    );
  };

  // Flèche suivante
  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        onClick={onClick}
        style={{
          position: "absolute",
          top: "50%",
          right: "15px",
          transform: "translate(0, -50%)",
          zIndex: 2,
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: "orange",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span style={{ color: "white", fontSize: "20px" }}>&#10095;</span>
      </div>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="container-fluid carousel bg-light px-0">
      <div className="row g-0 justify-content-end">
        <div className="col-12 col-lg-7 col-xl-9">
          <Slider {...settings}>
            {/* Slide 1 */}
            <div className="row g-0 header-carousel-item align-items-center">
              <div
                className="col-xl-6 carousel-img"
                data-aos="fade-left"
                data-aos-delay="100"
              >
                <img
                  src="/images/carousel-1.png"
                  className="img-fluid w-100"
                  alt="Image"
                />
              </div>
              <div className="col-xl-6 carousel-content p-4">
                <h4
                  className="text-uppercase fw-bold mb-4"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  style={{ letterSpacing: "3px" }}
                >
                  Save Up To A $400
                </h4>
                <h1
                  className="display-3 text-capitalize mb-4"
                  data-aos="fade-right"
                  data-aos-delay="300"
                >
                  On Selected Laptops & Desktop Or Smartphone
                </h1>
                <p
                  className="text-dark"
                  data-aos="fade-right"
                  data-aos-delay="500"
                >
                  Terms and Condition Apply
                </p>
                <Link
                  to="/shop"
                  className="btn btn-warning rounded-pill py-3 px-5"
                  data-aos="fade-right"
                  data-aos-delay="700"
                  style={linkStyle}
                >
                  Shop Now
                </Link>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="row g-0 header-carousel-item align-items-center">
              <div
                className="col-xl-6 carousel-img"
                data-aos="fade-left"
                data-aos-delay="100"
              >
                <img
                  src="/images/carousel-2.png"
                  className="img-fluid w-100"
                  alt="Image"
                />
              </div>
              <div className="col-xl-6 carousel-content p-4">
                <h4
                  className="text-uppercase fw-bold mb-4"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  style={{ letterSpacing: "3px" }}
                >
                  Save Up To A $200
                </h4>
                <h1
                  className="display-3 text-capitalize mb-4"
                  data-aos="fade-right"
                  data-aos-delay="300"
                >
                  On Selected Laptops & Desktop Or Smartphone
                </h1>
                <p
                  className="text-dark"
                  data-aos="fade-right"
                  data-aos-delay="500"
                >
                  Terms and Condition Apply
                </p>
                <Link
                  to="/shop"
                  className="btn btn-warning rounded-pill py-3 px-5"
                  data-aos="fade-right"
                  data-aos-delay="700"
                  style={linkStyle}
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </Slider>
        </div>

        {/* Banner à droite */}
        <div
          className="col-12 col-lg-5 col-xl-3"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <div className="carousel-header-banner h-100">
            <img
              src="images/header-img.jpg"
              className="img-fluid w-100 h-100"
              style={{ objectFit: "cover" }}
              alt="Image"
            />
            <div className="carousel-banner-offer">
              <p className="bg-warning text-white rounded fs-5 py-2 px-4 mb-0 me-3">
                Save $48.00
              </p>
              <p className="text-warning fs-5 fw-bold mb-0">Special Offer</p>
            </div>
            <div className="carousel-banner">
              <div className="carousel-banner-content text-center p-4">
                <Link to="/category/smartphone" className="d-block mb-2 text-warning" style={linkStyle}>
                  SmartPhone
                </Link>
                <Link to="/product/apple-ipad-mini-g2356" className="d-block fs-3 text-light" style={linkStyle}>
                  Apple iPad Mini <br /> G2356
                </Link>
                <del className="me-2 text-light fs-5">$1,250.00</del>
                <span className="text-warning fs-5">$1,050.00</span>
              </div>
              <Link to="/cart" className="btn btn-warning  text-light rounded-pill py-2 px-4" style={linkStyle}>
                <i className="fas fa-shopping-cart me-2"></i> Add To Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Carousel;
