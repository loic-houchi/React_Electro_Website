// src/components/Topbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Topbar = () => {
  return (
    <>
      {/* Topbar Start */}
      <div className="container-fluid px-5 d-none border-bottom d-lg-block">
        <div className="row gx-0 align-items-center">
          {/* Left section */}
          <div className="col-lg-4 text-center text-lg-start mb-lg-0">
            <div className="d-inline-flex align-items-center" style={{ height: "45px" }}>
              <Link to="#" className="text-muted me-2 text-decoration-none">Help</Link><small> / </small>
              <Link to="#" className="text-muted mx-2 text-decoration-none">Support</Link><small> / </small>
              <Link to="#" className="text-muted ms-2 text-decoration-none">Contact</Link>
            </div>
          </div>

          {/* Center section */}
          <div className="col-lg-4 text-center d-flex align-items-center justify-content-center">
            <small className="text-dark">Call Us: </small>
            <Link to="#" className="text-muted ms-2 text-decoration-none">(+012) 1234 567890</Link>
          </div>

          {/* Right section */}
          <div className="col-lg-4 text-center text-lg-end">
            <div className="d-inline-flex align-items-center" style={{ height: "45px" }}>
              {/* Currency dropdown */}
              <div className="dropdown">
                <Link to="#" className="dropdown-toggle text-muted me-2 text-decoration-none" data-bs-toggle="dropdown">
                  <small>USD</small>
                </Link>
                <div className="dropdown-menu rounded">
                  <Link to="#" className="dropdown-item text-decoration-none">Euro</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Dollar</Link>
                </div>
              </div>

              {/* Language dropdown */}
              <div className="dropdown">
                <Link to="#" className="dropdown-toggle text-muted mx-2 text-decoration-none" data-bs-toggle="dropdown">
                  <small>English</small>
                </Link>
                <div className="dropdown-menu rounded">
                  <Link to="#" className="dropdown-item text-decoration-none">English</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Turkish</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Spanish</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Italian</Link>
                </div>
              </div>

              {/* Dashboard dropdown */}
              <div className="dropdown">
                <Link to="#" className="dropdown-toggle text-muted ms-2 text-decoration-none" data-bs-toggle="dropdown">
                  <small><i className="fa fa-home me-2"></i> My Dashboard</small>
                </Link>
                <div className="dropdown-menu rounded">
                  <Link to="#" className="dropdown-item text-decoration-none">Login</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Wishlist</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">My Cart</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Notifications</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Account Settings</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">My Account</Link>
                  <Link to="#" className="dropdown-item text-decoration-none">Log Out</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logo + Search + Icons */}
      <div className="container-fluid px-5 py-4 d-none d-lg-block">
        <div className="row gx-0 align-items-center text-center">
          {/* Logo */}
          <div className="col-md-4 col-lg-3 text-center text-lg-start">
            <div className="d-inline-flex align-items-center">
              <Link to="/" className="navbar-brand p-0 text-decoration-none">
                <h1 className="display-5 text-warning m-0">
                  <i className="fas fa-shopping-bag text-danger me-2"></i>Electro
                </h1>
              </Link>
            </div>
          </div>

          {/* Search */}
          <div className="col-md-4 col-lg-6 text-center">
            <div className="position-relative ps-4">
              <div className="d-flex border rounded-pill">
                <input
                  className="form-control border-0 rounded-pill w-100 py-3"
                  type="text"
                  placeholder="Search Looking For?"
                />
                <select
                  className="form-select text-dark border-0 border-start rounded-0 p-3"
                  style={{ width: "300px" }}
                >
                  <option value="All Category">All Category</option>
                  <option value="Category 1">Category 1</option>
                  <option value="Category 2">Category 2</option>
                  <option value="Category 3">Category 3</option>
                  <option value="Category 4">Category 4</option>
                </select>
                <button
                  type="button"
                  className="btn btn-warning rounded-pill py-3 px-5"
                  style={{ border: 0 }}
                >
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Icons */}
          <div className="col-md-4 col-lg-3 text-center text-lg-end">
            <div className="d-inline-flex align-items-center">
              <Link to="#" className="text-muted d-flex align-items-center justify-content-center me-3 text-decoration-none">
                <span className="rounded-circle btn-md-square border">
                  <i className="fas fa-random"></i>
                </span>
              </Link>
              <Link to="#" className="text-muted d-flex align-items-center justify-content-center me-3 text-decoration-none">
                <span className="rounded-circle btn-md-square border">
                  <i className="fas fa-heart"></i>
                </span>
              </Link>
              <Link to="#" className="text-muted d-flex align-items-center justify-content-center text-decoration-none">
                <span className="rounded-circle btn-md-square border">
                  <i className="fas fa-shopping-cart"></i>
                </span>
                <span className="text-dark ms-2">$0.00</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}
    </>
  );
};

export default Topbar;
