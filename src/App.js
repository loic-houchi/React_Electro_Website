import logo from './logo.svg';
import './App.css';
import Home from './components/pages/Home';
import Footer from './components/pages/inc/Footer';
import Copyright from './components/pages/inc/Copyright';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <>
      <Home />
      <Footer />
      <Copyright/>
     <a 
        href="#" 
        className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center back-to-top"
        style={{ width: "50px", height: "50px" }}
      >
        <i className="fa fa-arrow-up"></i>
      </a>

    </>
  );
}

export default App;