import react from 'react';
import {Link} from 'react-router-dom';
import image1 from '../assets/images/img1.jpg';
import image2 from '../assets/images/img2.jpg';
import image3 from '../assets/images/img3.jpg';
import image4 from '../assets/images/img4.jpg';
import image5 from '../assets/images/img5.jpg';
import image6 from '../assets/images/img6.jpg';
import image7 from '../assets/images/img7.jpg';
import image8 from '../assets/images/img8.jpg';
import image9 from '../assets/images/img9.jpg';

function Home() {
    return(
        <>
                <nav className="navbar navbar-expand-lg navbar-light bg-info">
  <div className="container-fluid">
    <Link to="/" className="navbar-brand" style={{ fontSize: '20px' }}>BICYCLE SHOP</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 m-auto">
        <li className="nav-item">
          <Link to="/" className="nav-link active" aria-current="page">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/link" className="nav-link text-dark">About</Link>
        </li>
       <li className="nav-item">
          <Link to="/link" className="nav-link text-dark">Product</Link>
        </li>
       
        <li className="nav-item">
          <Link to="/contact" className="nav-link text-dark">Contact</Link>
        </li>
      </ul>
      <form className="d-flex">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
<div className="container-fluid">
    <div className="row">
        <div className="col-md-12">
            <img src={image1} className="img-fluid w-100" alt="image" style={{height:'600px'}}></img>
        </div>
    </div>
</div>
<div className="container-fluid">
  <div className="row justify-content-center mt-5 mb-5">
    <h1 className="text-center mb-5 text-primary">OUR COLLECTIONS </h1>
    <div className="col-md-2 text-center">
      <img src={image2} className="img-fluid w-100 h-75" alt="image"></img>
      <h1 className="mt-3 text-secondary">Mountain Cycles</h1>
    </div>
    <div className="col-md-2 text-center">
      <img src={image3} className="img-fluid w-100 h-75" alt="image"></img>
      <h1 className="mt-3 text-secondary">Road Cycles</h1>
    </div>
    <div className="col-md-2 text-center">
      <img src={image4} className="img-fluid w-100 h-75" alt="image"></img>
      <h1 className="mt-3 text-secondary">Hybrid Bicycles</h1>
    </div>
    <div className="col-md-2 text-center">
      <img src={image5} className="img-fluid w-100 h-75" alt="image"></img>
      <h1 className="mt-3 text-secondary">Electric Cycles</h1>
    </div>
    <div className="col-md-2 text-center">
      <img src={image6} className="img-fluid w-100 h-75" alt="image"></img>
      <h1 className="mt-3 text-secondary">Kids' & Junior Cycles</h1>
    </div>
  </div>
</div>
<div className="container-fluid">
  <div className="row justify-content-center">
      <h1 className="text-center mb-5 text-danger mt-5">EXCLUSIVE DEALS</h1>
      <div className="accordion accordion-flush" id="accordionFlushExample">
  <div className="accordion-item w-50 m-auto shadow-lg p-3 mb-5 rounded" style={{backgroundColor:'violet'}}>
    <h2 className="accordion-header" id="flush-headingOne">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne" style={{backgroundColor:'tomato'}}>
       Q1. What type of cycle is best for me?
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" aria-labelledby="flush-headingOne" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">This depends on your needs: Road Bikes: For long-distance rides and smooth surfaces. Mountain Bikes: For off-road trails and rugged terrain.</div>
    </div>
  </div>
  <div className="accordion-item w-50 m-auto mt-3 shadow p-3 mb-5  rounded" style={{backgroundColor:'violet'}}>
    <h2 className="accordion-header" id="flush-headingTwo">
      <button className="accordion-button collapsed text-white" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo" style={{backgroundColor:'tomato'}}>
        Q2. What size bike do I need?
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" aria-labelledby="flush-headingTwo" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body text-white">Bike size is crucial for comfort and performance. Measure your height and then refer to the size chart.</div>
    </div>
  </div>
  <div className="accordion-item w-50 m-auto mt-3 shadow p-3 mb-5  rounded" style={{backgroundColor:'violet'}}>
    <h2 className="accordion-header" id="flush-headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree" style={{backgroundColor:'tomato'}}>
        Q3. What features should I look for in a bike?
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" aria-labelledby="flush-headingThree" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Key features include: Frame material (aluminum, carbon fibre, steel) Gear system (single-speed or multi-speed) Braking system.</div>
    </div>
  </div>
  <div className="accordion-item w-50 m-auto mt-3 shadow p-3 mb-5 rounded" style={{backgroundColor:'violet'}}>
    <h2 className="accordion-header" id="flush-headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree" style={{backgroundColor:'tomato'}}>
        Q4. Do I need accessories with my bike?
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" aria-labelledby="flush-headingThree" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Yes! Common accessories include: Helmet (safety first) Bike lock Lights and reflectors Water bottle holder Repair kit.</div>
    </div>
  </div>
  <div className="accordion-item w-50 m-auto mt-3 shadow p-3 mb-5 rounded" style={{backgroundColor:'violet'}}>
    <h2 className="accordion-header" id="flush-headingThree">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree" style={{backgroundColor:'tomato'}}>
        Q5. How do I maintain my bike?
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" aria-labelledby="flush-headingThree" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Regularly clean and lubricate the chain. Check tire pressure and brakes before every ride. Schedule periodic tune-ups with a professional.</div>
    </div>
  </div>
</div>
  </div>
</div>
<div className="container-fluid mb-5">
  <div className="row">
    <div className="col-md-3 d-flex align-items-center justify-content-center">
      <img src={image7} className="img-fluid w-100" alt="image"></img>
    </div>
    <div className="col-md-6">
      <img src={image8} className="img-fluid w-100 h-100" alt="image"></img>
    </div>
    <div className="col-md-3 d-flex align-items-center justify-content-center">
      <img src={image9} className="img-fluid w-100" alt="image"></img>  
    </div>
    <h1 className="text-center fw-bold mt-5 text-success">BEST SELLING AND FAST DELIVERY</h1>
  </div>
</div>
<div className="container-fluid" style={{backgroundColor: '#eff75c'}}>
    <div className="row justify-content-center">
        
        <div className="col-md-4">
            <h1 className="text-center text-primary  fw-bold">COMPANY</h1>
            <div className="d-flex justify-content-center">
                <div className="text-start">
                    <ul className="fs-5 fw-bold list-unstyled">
                        <li className="footer-items"><Link to="" className="nav-link text-light">Contact Us</Link></li>
                        <li className="footer-items"><Link to="" className="nav-link text-light">Returns+Refunds</Link></li>
                        <li className="footer-items"><Link to="" className="nav-link text-light">Shipping</Link></li>
                        <li className="footer-items"><Link to="" className="nav-link text-light">Terms of Service</Link></li>
                        <li className="footer-items"><Link to="" className="nav-link text-light">Refund Policy</Link></li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="col-md-4">
            <h1 className="text-primary text-center fw-bold">QUICK LINKS</h1>
            <div className="d-flex justify-content-center">
                <ul className="text-start fs-5  fw-bold list-unstyled">
                    <li className="footer-items"><Link to="" className="nav-link text-light">Track Order</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">About Us</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Stores</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">FAQs</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Care Instructions</Link></li>
                </ul>
            </div>
        </div>
        <div className="col-md-4">
            <h1 className="text-primary text-center fw-bold">COLLECTIONS</h1>
            <div className="d-flex justify-content-center">
                <ul className="text-start fs-5  fw-bold list-unstyled">
                    <li className="footer-items"><Link to="" className="nav-link text-light">New Arrivals</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Electric Bikes</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Mountain Bikes</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Hybrid Bikes</Link></li>
                    <li className="footer-items"><Link to="" className="nav-link text-light">Luxury Bikes</Link></li>
                </ul>
            </div>
        </div>
        
        <div className="col-md-11 border-top border-light border-2 mt-5 mb-5">
                <div className="text-center">
                    <h1 className="text-primary">Follow Us</h1>
                    <h1 className=""> ⓕ 🅾 𝕏  ✉︎ ▶ </h1>
                </div>
            </div>
        </div>
    </div>
        </>
    )
}
export default Home;
