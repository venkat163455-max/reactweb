import React from 'react';
import { Link } from 'react-router-dom';
import lctionicon from './images/lctnicon.png';
import emailicon from './images/emlicon.svg'
import fbicon from './images/sclicn1.svg'
import instaicon from './images/sclicn3.svg'
import fnlicon from './images/sclicn3.svg'

const Footer = () => {
  return (
    <div>
        <div className="footrbg">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="row justify-content-center">
                            <div className="col-md-4">
                                <h6>About Us</h6>
                                <p className="small"> Zlicc offers intelligent, easy-to-integrate digital solutions that help brands engage better, scale smarter, and deliver measurable impact across every touchpoint.</p>
                            </div>
                            <div className="col-md-3">
                                <h6>Product</h6>
                                <ul className="list-unstyled">
                                <li><Link to="/" className="text-white text-decoration-none">Checkin App</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Engagement App</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Event App</Link></li>
                                </ul>
                            </div>
                            <div className="col-md-5">
                                <h6>Solutions</h6>
                                <ul className="list-unstyled">
                                <li><Link to="/" className="text-white text-decoration-none">Event & Expo Automation Suite</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">AI-Powered Digihumans</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Virtual & Hybrid Events</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Brand Engagement Tech</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row justify-content-center">
                            <div className="col-md-4">
                                <h6>Resources</h6>
                                <ul className="list-unstyled">
                                <li><Link to="/" className="text-white text-decoration-none">Case studies</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Industry use-cases</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Blogs</Link></li>
                                </ul>
                            </div>
                            <div className="col-md-4">
                                <h6>Company</h6>
                                <ul className="list-unstyled">
                                <li><Link to="/company/aboutus" className="text-white text-decoration-none">About us</Link></li>
                                <li><Link to="/" className="text-white text-decoration-none">Careers</Link></li>
                                <li><Link to="/company/contactus" className="text-white text-decoration-none">Contact us</Link></li>
                                </ul>
                            </div>
                            <div className="col-md-4">
                                <h6>Contact Us</h6>
                                <ul className="list-unstyled mt-lg-4">
                                <li><img className="me-2" src={lctionicon} style={{width:'22px'}} alt="fb"/> Mumbai</li>
                                <li><img className="me-2" src={lctionicon} style={{width:'22px'}} alt="fb"/> Delhi</li>
                                <li><img className="me-2" src={lctionicon} style={{width:'22px'}} alt="fb"/> Hyderabad</li>
                                <li><img className="me-2" src={emailicon} style={{width:'22px'}} alt="fb"/> support@zlicc.com</li>
                                </ul>
                                <h6 className="mt-4 mt-lg-5">Follow us</h6>
                                <div className="d-flex gap-3">
                                    <Link to="/"><img src={fbicon} alt="fb"/></Link>
                                    <Link to="/"><img src={instaicon} alt="Insta"/></Link>
                                    <Link to="/"><img src={fnlicon} alt="icon"/></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="ftrcpybg">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-md-12">
						<p className="cpytxt mb-0">© Zlicc 2025 All Rights Reserved</p>
					</div>
				</div>
			</div>
		</div>
    </div>
  )
}

export default Footer
