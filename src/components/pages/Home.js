import React from "react";
import Carousel from "./inc/Caroussel";
// import Spinner from "../inc/Spinner";
import Topbar from "../inc/Topbar";
import NavbarHero from "../inc/NavbarHero";
import ProductsOffer from "./inc/ProductsOffer";
import Services from "./inc/Services";
import OurProducts from "./inc/OurProducts";
import ProductBanner from "./inc/ProductBanner";
import ProductList from "./inc/ProductList";
import BestsellerProducts from "./inc/BestsellerProducts";
 




function Home() {
    return (
        <>
             {/* Spinner Start  */}
               {/* <Spinner/> */}
            {/* Spinner End  */}


            {/* Topbar Start  */}
                <Topbar/>
            {/* Topbar End  */}

            {/* Navbar & Hero Start  */}
                < NavbarHero/>
            {/* Navbar & Hero End */}

            {/* Carousel Start */}
                <Carousel/>     
            {/* Carousel End */}

            {/*  Searvices Start  */}
                <Services/>
            {/* <!-- Searvices End --> */}

            {/* <!-- Products Offer Start --> */}
                <ProductsOffer/>
            {/* <!-- Products Offer End --> */}                   


            {/* <!-- Our Products Start --> */}
                <OurProducts/>
            {/* <!-- Our Products End --> */}                             

            {/* <!-- Product Banner Start --> */}
                <ProductBanner/>
            {/* <!-- Product Banner End --> */}

            {/*  <!-- Product List Satrt --> */}
                <ProductList/>
            {/*  <!-- Product List End --> */}

            {/*   <!-- Bestseller Products Start --> */}
                <BestsellerProducts/>
            {/*   <!-- Bestseller Products End --> */}

            {/*   <!-- Footer Start --> */}
            {/*   <!-- Footer End --> */}


          
         


        </>
    );
}
export default Home;