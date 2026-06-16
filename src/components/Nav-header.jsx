import React from 'react';
import logo from './images/zlicc-logo.png';
import mnucntimg from './images/mnucntct-img.jpg';
import mnucntimg1 from './images/mnucntct-img2.png';
import mnucntimg2 from './images/mnucntct-img3.png';
import mnucntimg3 from './images/mnucntct-img4.png';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

const NavHeader = () => {
  const location = useLocation();

  const isSolutionsActive = location.pathname.startsWith("/Solutions");
  const isProductActive = location.pathname.startsWith("/Product");
  const isResourcesActive = location.pathname.startsWith("/resources");
  const isCompanyActive = location.pathname.startsWith("/company") || location.pathname.startsWith("/about") || location.pathname.startsWith("/career") || location.pathname.startsWith("/contactus");


  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-light navshdow fixed-top">
            <div className="container">
                <Link className="navbar-brand" to="/"><img src={logo} alt="Logo" /></Link>
                {/* Toggle button for offcanvas */}
                <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar"
                aria-controls="offcanvasNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Offcanvas Menu */}
                <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                    <div className="offcanvas-header">
                        <h5 className="offcanvas-title" id="offcanvasNavbarLabel"><img src={logo} alt="Logo" /></h5>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div className="offcanvas-body">
                        <ul className="navbar-nav justify-content-evenly flex-grow-1 pe-3">
                            {/* Dropdown Menu */}
                            <li className={`nav-item dropdown position-static navmegamnu ${isSolutionsActive ? "active" : ""}`}>
                               <NavLink
                                    to="/solutions"
                                    className={({ isActive }) => `nav-link dropdown-toggle ${isActive ? "active" : ""}`}
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                    Solutions
                                </NavLink>
                                <div className="dropdown-menu navdrpdspn w-100 border-0 rounded-0 mt-0 px-3 py-4 bg-white">
                                    <div className='container'>
                                        <div className='row justify-content-center'>
                                            <div className="col-md-12">
                                                <div className="row justify-content-center">
                                                    <div className="col-md-9 col-lg-10">
                                                        <h5>Solutions That Power Every Moment</h5>
                                                        <div className="row justify-content-center">
                                                            <div className="col-md-3 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnusltnicon1">
                                                                        <li className="nveventste"><h6>Event &amp; Expo<br />Automation Suite</h6></li>
                                                                    </ul>
                                                                </div>
                                                                <ul>
                                                                    <li>Smart registration &amp; microsites</li>
                                                                    <li>QR/RFID check-ins with facial recognition</li>
                                                                    <li>AI matchmaking &amp; real-time analytics</li>
                                                                </ul>
                                                                <Link className="dropdown-item nvdrplnk" to="/">Explore Automation Suite <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                            </div>
                                                            <div className="col-md-3 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnusltnicon2">
                                                                        <li className="nveventste"><h6>AI Humanoids &amp; <br />Digital Conversations</h6></li>
                                                                    </ul>
                                                                </div>
                                                                <ul>
                                                                    <li>Human-like, multilingual conversations</li>
                                                                    <li>Customizable personality, voice &amp; appearance</li>
                                                                </ul>
                                                                <Link className="dropdown-item nvdrplnk" to="/">Meet the Digital Humans <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                            </div>
                                                            <div className="col-md-3 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnusltnicon3">
                                                                        <li className="nveventste"><h6 className="mb-4">Virtual &amp; Hybrid Events</h6></li>
                                                                    </ul>
                                                                </div>
                                                                <ul>
                                                                    <li>Custom 3D environments &amp; auditoriums</li>
                                                                    <li>Seamless live + on-demand streaming</li>
                                                                    <li>AI matchmaking &amp; networking lounges</li>
                                                                </ul>
                                                                <Link className="dropdown-item nvdrplnk" to="/">Go Virtual with Zlicc <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                            </div>
                                                            <div className="col-md-3 mb-3 pe-lg-0">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnusltnicon4">
                                                                        <li className="nveventste"><h6>Event Tech &amp; <br />Engagement Tools</h6></li>
                                                                    </ul>
                                                                </div>
                                                                <ul>
                                                                    <li>AR/VR brand zones &amp; MR demos</li>
                                                                    <li>Gamified quizzes, leaderboards, giveaways</li>
                                                                    <li>AI selfie booths with social sharing</li>
                                                                </ul>
                                                                <Link className="dropdown-item nvdrplnk" to="/">See Engagement in Action <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                            </div>
                                                            {/* Add more columns as needed */}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3 col-lg-2 ">
                                                        <div className="card demo-card text-center">
                                                            <div className="demo-image-container">
                                                                <img src={mnucntimg} className="demo-image" alt="Request Demo" />
                                                            </div>
                                                            <div className="card-body p-3">
                                                                <h5 className="card-title mb-1 mt-1">Request Demo</h5>
                                                                <p className="cadtext mb-2">Experience our software firsthand with a customized demo.</p>
                                                                <Link to="/" className="btn btn-yellow">Contact Us</Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>   

                            {/* Dropdown Menu */}
                            <li className={`nav-item dropdown position-static navmegamnu ${isProductActive ? "active" : ""}`}>
                                <NavLink
                                    to="/resources"
                                    className={({ isActive }) => `nav-link dropdown-toggle ${isActive ? "active" : ""}`}
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                    Product
                                </NavLink>
                                <div className="dropdown-menu navdrpdspn w-100 border-0 rounded-0 mt-0 px-3 py-4 bg-white">
                                    <div className="container">
                                        <div className="row justify-content-center">
                                            <div className="col-md-12">
                                                <div className="row justify-content-center">
                                                    <div className="col-md-9 col-lg-10">
                                                        <h5>Zlicc Innovations: Cutting-Edge Digital & Virtual Experiences</h5>
                                                        <div className="row justify-content-center">
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuprdcticon1 crcleclr">
                                                                        <li className="nveventste"><h6>Zlicc Check-In<br/>App - ZliccSync</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Frictionless Entry. Flawless First Impressions.</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Check-In App <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                                
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuprdcticon2 crcleclr">
                                                                        <li className="nveventste"><h6>Zlicc Engagement<br/>App - ZliccPulse</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Turn Events Into Experiences. And Experiences Into Results.</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Engagement App <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                                
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuprdcticon3 crcleclr">
                                                                        <li className="nveventste"><h6>Introducing Zlicc360: Your Ultimate<br/>Event Companion</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Elevate your event experience with Zlicc360</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Introducing Zlicc360 <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                                
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3 col-lg-2 pe-lg-0">
                                                        <div className="card demo-card text-center">
                                                            <div className="demo-image-container">
                                                                <img src={mnucntimg1} alt="Demo Illustration" className="demo-image" />
                                                            </div>
                                                            <div className="card-body">
                                                                <h5 className="card-title mb-1 mt-1">Zlicc Innovations</h5>
                                                                <p className="cadtext">Zlicc software helps you plan and run events easily.</p>
                                                                <Link to="/" className="btn btn-yellow">Contact Us</Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            {/* Dropdown Menu */}
                            <li className={`nav-item dropdown position-static navmegamnu ${isResourcesActive ? "active" : ""}`}>
                                <NavLink
                                to="/resources"
                                className={({ isActive }) => `nav-link dropdown-toggle ${isActive ? "active" : ""}`}
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false">
                                Resources
                                </NavLink>
                                <div className="dropdown-menu navdrpdspn w-100 border-0 rounded-0 mt-0 px-3 py-4 bg-white">
                                    <div className="container">
                                        <div className="row justify-content-center">
                                            <div className="col-md-12">
                                                <div className="row justify-content-center">
                                                    <div className="col-md-9 col-lg-10">
                                                        <h5>Explore Insights & Success Stories</h5>
                                                        <div className="row justify-content-start">
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuresrcicon1 crcleclrsrce">
                                                                        <li className="nveventste"><h6>Case-studies</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>How brands leverage Zlicc for successful events</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Case-studies <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuresrcicon2 crcleclrsrce">
                                                                        <li className="nveventste"><h6>Industry use-cases</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Explore new products and company updates.</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Industry use-cases <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnuresrcicon3 crcleclrsrce">
                                                                        <li className="nveventste"><h6>Blogs</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Show how businesses use a product to fix problems, work better, &amp; grow.</p>
                                                                        </div>
                                                                        <Link to="/" className="dropdown-item nvdrplnk">Explore Blogs <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3 col-lg-2 pe-lg-">
                                                        <div className="card demo-card text-center">
                                                            <div className="demo-image-container">
                                                                <img src={mnucntimg2} alt="Demo Illustration" className="demo-image" />
                                                            </div>
                                                            <div className="card-body">
                                                                <h5 className="card-title mb-1 mt-1">Explore Insights & Success Stories</h5>
                                                                <Link to="/" className="btn btn-yellow">Read More <i className="ps-1 fa-solid fa-arrow-right"></i></Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            {/* Dropdown Menu */}
                             <li className={`nav-item dropdown position-static navmegamnu ${isCompanyActive ? "active" : ""}`}>
                                <NavLink to="/company" className={({ isActive }) => `nav-link dropdown-toggle ${isActive || isCompanyActive ? "active" : ""}`}
                                    role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Company
                                </NavLink>
                                <div className="dropdown-menu navdrpdspn w-100 border-0 rounded-0 mt-0 px-3 py-4 bg-white">
                                    <div className="container">
                                        <div className="row justify-content-center">
                                            <div className="col-md-12">
                                                <div className="row justify-content-center">
                                                    <div className="col-md-9 col-lg-10">
                                                        <h5>COMPANY</h5>
                                                        <div className="row justify-content-start">
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnucmpnyicon1 crcleclcmpny">
                                                                        <li className="nveventste"><h6>About Us</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Your Event Technology Partners</p>
                                                                        </div>
                                                                        <NavLink to="/company/aboutus" className={({ isActive }) => `dropdown-item nvdrplnk ${isActive ? "active" : ""}`}>
                                                                            Explore About Us <FontAwesomeIcon icon={faArrowRight} />
                                                                        </NavLink>
                                                                        {/* <Link to="/" className="dropdown-item nvdrplnk">Explore About Us <FontAwesomeIcon icon={faArrowRight} /></Link> */}
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnucmpnyicon2 crcleclcmpny">
                                                                        <li className="nveventste"><h6>Career</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Have a question? Contact us now.</p>
                                                                        </div>
                                                                        <NavLink to="/company/career" className={({ isActive }) => `dropdown-item nvdrplnk ${isActive ? "active" : ""}`}>
                                                                            Explore Career <FontAwesomeIcon icon={faArrowRight} />
                                                                        </NavLink>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4 mb-3">
                                                                <div className="dflxmnu nviconlst">
                                                                    <ul className="mnucmpnyicon3 crcleclcmpny">
                                                                        <li className="nveventste"><h6>Contact us</h6>
                                                                        <div className="nvmnsde">
                                                                            <p>Join us to build next-level event solutions.</p>
                                                                        </div>
                                                                        <NavLink to="/company/contactus" className={({ isActive }) => `dropdown-item nvdrplnk ${isActive ? "active" : ""}`}>
                                                                            Explore Contact us <FontAwesomeIcon icon={faArrowRight} />
                                                                        </NavLink>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-3 col-lg-2 pe-lg-0">
                                                        <div className="card demo-card text-center">
                                                            <div className="demo-image-container">
                                                                <img src={mnucntimg3} alt="Demo Illustration" className="demo-image" />
                                                            </div>
                                                            <div className="card-body">
                                                                <h5 className="card-title mb-1 mt-1">Join our technology.</h5>
                                                                <Link to="/" className="btn btn-yellow">Read More <FontAwesomeIcon icon={faArrowRight} /></Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>

                        {/* Button in last li */}
                        <div className="nav-item">
                            <Link to="/company/contactus" className="btn rqstbtn w-100">Request Demo</Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default NavHeader


