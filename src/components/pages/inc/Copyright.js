import React from "react";
import { Link } from "react-router-dom";

/**
 * Animation professionnelle AOS appliquée :
 * - fade-up sur le conteneur principal
 * - effet en cascade possible avec data-aos-delay
 * - durée personnalisée avec data-aos-duration
 */
export default function Copyright() {
  return (
    <div className="container-fluid copyright py-4" data-aos="fade-up">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-6 text-center text-md-start mb-md-0">
            <span className="text-white">
              <Link to="/" className="border-bottom text-white">
                <i className="fas fa-copyright text-light me-2"></i>
                Your Site Name
              </Link>
              , All right reserved.
            </span>
          </div>
          <div className="col-md-6 text-center text-md-end text-white">
            {/* 
              This template is free as long as you keep the author’s credit link.
              To remove the credit link, purchase the Credit Removal License.
            */}
            Designed By{" Houchi"}
            <Link to="/" className="border-bottom text-white">
              Houchi tech
            </Link>
            . Distributed By{" "}
            <Link to="/" className="border-bottom text-white">
              Houchi tech
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
