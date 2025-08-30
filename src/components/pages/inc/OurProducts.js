// src/components/OurProducts.jsx
import React from "react";
import { Link } from "react-router-dom";


const OurProducts = () => {
  return (
    <>
    
    <div  className="container-fluid product py-5" data-aos="fade-right" data-aos-delay="100" data-aos-duration="1200">
/**
 * Animation professionnelle AOS appliquée :
 * - zoom-in sur le titre
 * - fade-up sur la liste de produits
 * - effet en cascade avec data-aos-delay
 * - durée personnalisée avec data-aos-duration
 */
        <div  className="container py-5">
            <div  className="tab- className">
                <div  className="row g-4">
                    <div  className="col-lg-4 text-start wow fadeInLeft" data-wow-delay="0.1s">
                                <h1>Our Products</h1>
                    </div>
                    <div  className="col-lg-8 text-end wow fadeInRight" data-wow-delay="0.1s">
                        <ul className="nav nav-pills d-inline-flex text-center mb-5">
                        {[
                            { id: "#tab-1", label: "All Products" },
                            { id: "#tab-2", label: "New Arrivals" },
                            { id: "#tab-3", label: "Featured" },
                            { id: "#tab-4", label: "Top Selling" }
                        ].map((tab, index) => (
                            <li className="nav-item mb-4" key={index}>
                            <Link
                                className={`d-flex mx-2 py-2 rounded-pill nav-link ${index === 0 ? "active" : ""}`}
                                data-bs-toggle="pill"
                                to={tab.id}
                            >
                                <span className="text-dark" style={{ width: "130px", textAlign: "center" }}>{tab.label}</span>
                            </Link>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>
                <div  className="tab-content">
                   <div id="tab-1" className="tab-pane fade show p-0 active">
                        <div className="row g-4">
                            <div className="col-md-6 col-lg-4 col-xl-3">
                            <div className="product-item rounded wow fadeInUp" data-wow-delay="0.1s">
                                <div className="product-item-inner border rounded">
                                <div className="product-item-inner-item">
                                    <img src="/images/product-3.png" className="img-fluid w-100 rounded-top" alt=""/>
                                    <div className="product-new">New</div>
                                    <div className="product-details">
                                    <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                        <i className="fa fa-eye fa-1x"></i>
                                    </Link>
                                    </div>
                                </div>
                                <div className="text-center rounded-bottom p-4">
                                    <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                    SmartPhone
                                    </Link>
                                    <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                    Apple iPad Mini <br /> G2356
                                    </Link>
                                    <del className="me-2 fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                </div>
                                <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4" 
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                </Link>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star"></i>
                                    </div>
                                    <div className="d-flex">
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                    </Link>
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                    </Link>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                            {/* Reproduire ce bloc pour tous les autres produits en adaptant data-wow-delay et images */}
                        </div>
                    </div>


                    <div id="tab-2" className="tab-pane fade show p-0">
                    <div className="row g-4">

                        <div className="col-md-6 col-lg-4 col-xl-3">
                        <div className="product-item rounded wow fadeInUp" data-wow-delay="0.1s">
                            <div className="product-item-inner border rounded">
                            <div className="product-item-inner-item">
                                <img src="/images/product-3.png" className="img-fluid rounded-top" alt=""/>
                                <div className="product-new">New</div>
                                <div className="product-details">
                                <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fa fa-eye fa-1x"></i>
                                </Link>
                                </div>
                            </div>
                            <div className="text-center rounded-bottom p-4">
                                <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                SmartPhone
                                </Link>
                                <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                Apple iPad Mini <br /> G2356
                                </Link>
                                <del className="me-2 fs-5">$1,250.00</del>
                                <span className="text-primary fs-5">$1,050.00</span>
                            </div>
                            </div>
                            <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                            <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                    style={{ textDecoration: "none", color: "inherit" }}>
                                <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                            </Link>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex">
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star"></i>
                                </div>
                                <div className="d-flex">
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                </Link>
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>

                        <div className="col-md-6 col-lg-4 col-xl-3">
                        <div className="product-item rounded wow fadeInUp" data-wow-delay="0.3s">
                            <div className="product-item-inner border rounded">
                            <div className="product-item-inner-item">
                                <img src="/images/product-4.png" className="img-fluid w-100 rounded-top" alt=""/>
                                <div className="product-new">New</div>
                                <div className="product-details">
                                <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fa fa-eye fa-1x"></i>
                                </Link>
                                </div>
                            </div>
                            <div className="text-center rounded-bottom p-4">
                                <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                SmartPhone
                                </Link>
                                <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                Apple iPad Mini <br /> G2356
                                </Link>
                                <del className="me-2 fs-5">$1,250.00</del>
                                <span className="text-primary fs-5">$1,050.00</span>
                            </div>
                            </div>
                            <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                            <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                    style={{ textDecoration: "none", color: "inherit" }}>
                                <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                            </Link>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex">
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star"></i>
                                </div>
                                <div className="d-flex">
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                </Link>
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>

                        {/* Répéter pour les autres produits en ajustant les images et data-wow-delay */}
                        
                    </div>
                    </div>


                    <div id="tab-3" className="tab-pane fade show p-0">
                    <div className="row g-4">

                        <div className="col-md-6 col-lg-4 col-xl-3">
                        <div className="product-item rounded wow fadeInUp" data-wow-delay="0.1s">
                            <div className="product-item-inner border rounded">
                            <div className="product-item-inner-item">
                                <img src="/images/product-9.png" className="img-fluid w-100 rounded-top" alt=""/>
                                <div className="product-details">
                                <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fa fa-eye fa-1x"></i>
                                </Link>
                                </div>
                            </div>
                            <div className="text-center rounded-bottom p-4">
                                <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                SmartPhone
                                </Link>
                                <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                Apple iPad Mini <br /> G2356
                                </Link>
                                <del className="me-2 fs-5">$1,250.00</del>
                                <span className="text-primary fs-5">$1,050.00</span>
                            </div>
                            </div>
                            <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                            <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                    style={{ textDecoration: "none", color: "inherit" }}>
                                <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                            </Link>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex">
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star"></i>
                                </div>
                                <div className="d-flex">
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                </Link>
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>

                        <div className="col-md-6 col-lg-4 col-xl-3">
                        <div className="product-item rounded wow fadeInUp" data-wow-delay="0.3s">
                            <div className="product-item-inner border rounded">
                            <div className="product-item-inner-item">
                                <img src="/images/product-10.png" className="img-fluid w-100 rounded-top" alt=""/>
                                <div className="product-details">
                                <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fa fa-eye fa-1x"></i>
                                </Link>
                                </div>
                            </div>
                            <div className="text-center rounded-bottom p-4">
                                <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                SmartPhone
                                </Link>
                                <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                Apple iPad Mini <br /> G2356
                                </Link>
                                <del className="me-2 fs-5">$1,250.00</del>
                                <span className="text-primary fs-5">$1,050.00</span>
                            </div>
                            </div>
                            <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                            <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                    style={{ textDecoration: "none", color: "inherit" }}>
                                <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                            </Link>
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex">
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star text-primary"></i>
                                <i className="fas fa-star"></i>
                                </div>
                                <div className="d-flex">
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                </Link>
                                <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>

                        {/* Répéter pour product-11 et product-12 */}
                        
                    </div>
                    </div>


                            
                    <div id="tab-4" className="tab-pane fade show p-0">
                        <div className="row g-4">

                            {/* Product 1 */}
                            <div className="col-md-6 col-lg-4 col-xl-3">
                            <div className="product-item rounded wow fadeInUp" data-wow-delay="0.1s">
                                <div className="product-item-inner border rounded">
                                <div className="product-item-inner-item">
                                    <img src="/images/product-14.png" className="img-fluid w-100 rounded-top" alt=""/>
                                    <div className="product-details">
                                    <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                        <i className="fa fa-eye fa-1x"></i>
                                    </Link>
                                    </div>
                                </div>
                                <div className="text-center rounded-bottom p-4">
                                    <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                    SmartPhone
                                    </Link>
                                    <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                    Apple iPad Mini <br /> G2356
                                    </Link>
                                    <del className="me-2 fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                </div>
                                <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                </Link>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star"></i>
                                    </div>
                                    <div className="d-flex">
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                    </Link>
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                    </Link>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                            {/* Product 2 */}
                            <div className="col-md-6 col-lg-4 col-xl-3">
                            <div className="product-item rounded wow fadeInUp" data-wow-delay="0.3s">
                                <div className="product-item-inner border rounded">
                                <div className="product-item-inner-item">
                                    <img src="/images/product-15.png" className="img-fluid w-100 rounded-top" alt=""/>
                                    <div className="product-details">
                                    <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                        <i className="fa fa-eye fa-1x"></i>
                                    </Link>
                                    </div>
                                </div>
                                <div className="text-center rounded-bottom p-4">
                                    <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                    SmartPhone
                                    </Link>
                                    <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                    Apple iPad Mini <br /> G2356
                                    </Link>
                                    <del className="me-2 fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                </div>
                                <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                </Link>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star"></i>
                                    </div>
                                    <div className="d-flex">
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                    </Link>
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                    </Link>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                            {/* Product 3 */}
                            <div className="col-md-6 col-lg-4 col-xl-3">
                            <div className="product-item rounded wow fadeInUp" data-wow-delay="0.5s">
                                <div className="product-item-inner border rounded">
                                <div className="product-item-inner-item">
                                    <img src="/images/product-17.png" className="img-fluid w-100 rounded-top" alt=""/>
                                    <div className="product-details">
                                    <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                        <i className="fa fa-eye fa-1x"></i>
                                    </Link>
                                    </div>
                                </div>
                                <div className="text-center rounded-bottom p-4">
                                    <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                    SmartPhone
                                    </Link>
                                    <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                    Apple iPad Mini <br /> G2356
                                    </Link>
                                    <del className="me-2 fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                </div>
                                <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                </Link>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star"></i>
                                    </div>
                                    <div className="d-flex">
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                    </Link>
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                    </Link>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                            {/* Product 4 */}
                            <div className="col-md-6 col-lg-4 col-xl-3">
                            <div className="product-item rounded wow fadeInUp" data-wow-delay="0.7s">
                                <div className="product-item-inner border rounded">
                                <div className="product-item-inner-item">
                                    <img src="/images/product-16.png" className="img-fluid w-100 rounded-top" alt=""/>
                                    <div className="product-details">
                                    <Link to="#" style={{ textDecoration: "none", color: "inherit" }}>
                                        <i className="fa fa-eye fa-1x"></i>
                                    </Link>
                                    </div>
                                </div>
                                <div className="text-center rounded-bottom p-4">
                                    <Link to="#" className="d-block mb-2" style={{ textDecoration: "none", color: "inherit" }}>
                                    SmartPhone
                                    </Link>
                                    <Link to="#" className="d-block h4" style={{ textDecoration: "none", color: "inherit" }}>
                                    Apple iPad Mini <br /> G2356
                                    </Link>
                                    <del className="me-2 fs-5">$1,250.00</del>
                                    <span className="text-primary fs-5">$1,050.00</span>
                                </div>
                                </div>
                                <div className="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                                <Link to="#" className="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4"
                                        style={{ textDecoration: "none", color: "inherit" }}>
                                    <i className="fas fa-shopping-cart me-2"></i> Add To Cart
                                </Link>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star text-primary"></i>
                                    <i className="fas fa-star"></i>
                                    </div>
                                    <div className="d-flex">
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-3"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-random"></i></span>
                                    </Link>
                                    <Link to="#" className="text-primary d-flex align-items-center justify-content-center me-0"
                                            style={{ textDecoration: "none", color: "inherit" }}>
                                        <span className="rounded-circle btn-sm-square border"><i className="fas fa-heart"></i></span>
                                    </Link>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                        </div>
                    </div>


                </div>
            </div>
        </div>
     </div>
        

           
                 
</>
  );
};

export default OurProducts;