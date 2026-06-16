import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import abtusimg from './images/abtusimg.png';
import abtusideImg1 from './images/abtuside-img1.png';
import AboutWhatweoffer from './About-Whatweoffer'; 
import abtprmsImg1 from './images/abtprmsimg.png';
import AboutOurpromis from './About-Ourpromis';
//import abtbrndplyImg from './images/abtbrndplyimg.png';
import DualBenefitsPage from './Benefitsection';
import LetsCreate from './Letscreate';

const Aboutus = () => {
  return (
    <div>
      <div className="container-fluid abtusbgclr pt-4 mb-5">
        <div className="container py-4">
            <div className="row justify-content-center align-items-center">
                <div className="col-md-6 my auto">
                    <div className="abtustxt">
                        <h2>Where Engagement<b /> Meets Intelligence.</h2>
                        <p>Transforming every interaction into measurable ROI through smart automation, human-centric design, and unforgettable brand experiences.</p>
                        <Link to="/company/contactus" className="btn btn-primary btn-lg btndv btnslide mt-3 me-auto">Request a demo <FontAwesomeIcon icon={faArrowRight} /></Link>
                    </div>
                </div>
                <div className="col-md-6 text-center text-lg-end">
                    <p><img src={abtusimg} alt="abtus hero" /></p>
                </div>
            </div>
        </div>
      </div> 
      <div className='container-fluid'>
        <div className='row justify-content-center'>
            <div className="col-12 mb-5">
				<div className="row justify-content-center">
					<div className="col-sm-12 col-lg-6 ps-0 pe-lg-5">
						<p><img src={abtusideImg1} className="w-100" alt="asideimage" /></p>
					</div>
					<div className="col-sm-12 col-lg-6">
						<div className="abthdvtxt">
							<h4>Our Philosophy</h4>
							<p>Zlicc offers intelligent, easy-to-integrate digital solutions that help brands engage better, scale smarter, and deliver measurable impact across every touchpoint.</p>
							<p>In today's distracted digital world, attention is hard to earn-and even harder to hold.<br />
							At Zlicc, we believe every interaction should drive real outcomes. That means not just engagement, but efficiency, measurable ROI, and lasting brand impact.</p>
							<p>We bring the science of automation together with the soul of human interaction-creating experiences that are intuitive, intelligent, and unforgettable.</p>
							<p>We don't do digital for the sake of it.<br />We do digital that delivers.</p>
						</div>
					</div>
				</div>
			</div>

            <div className='col-sm-12 col-lg-12 sltionsbg pt-5 mb-5'>
                <div className='container'>
                    <div className='row justify-content-center'>
                        <div className="col-md-12 mb-5">
							<div className="nmbrtxthd fntppns">
								<h2><span>What We Offer</span></h2>
								<p>Zlicc is your full-stack solution to plan, power, and scale high-performing events and campaigns.</p>
							</div>
						</div>
                        <div className="col-md-12 mb-5">
                            <AboutWhatweoffer />
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-sm-12 col-lg-12 pt-5 mb-5'>
                <div className='container'>
                    <div className='row justify-content-center'>
                        <div className="col-md-12 mb-5 me-auto">
							<div className="nmbrtxthd fntppns">
								<h2 className='text-start'><span>Our Promise to You</span></h2>
								<p className='text-start'>When you work with Zlicc, you get more than tools-you get outcomes.</p>
							</div>
						</div>
                        <div className="col-md-12 mb-5">
                            <div className='row justify-content-center'>
                                <div className="col-md-7 mb-auto">
                                        <AboutOurpromis />
                                </div>
                                <div className="col-md-5 mb-auto">
									<p className="abtprds"><img src={abtprmsImg1} className="w-100" alt="asideimg" /></p>
								</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-sm-12 col-lg-12 abtbrndbg pt-5'>
                <div className='container'>
                    <div className="row justify-content-center">
						{/* <div className="col-md-5 my-auto text-center pe-lg-5">
							<p className="pe-lg-5"><img src={abtbrndplyImg} alt="Brandimage" /></p>
						</div> */}
                        <div className="col-md-12">
                            <DualBenefitsPage />
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-sm-12 col-lg-12 abtimpctbg">
                <div className='row justify-content-center'>
                    <div className="col-md-12 mb-5">
                       <div className="nmbrtxthd fntppns">
                            <h2><span>Let's create impact with pride</span></h2>
                            <p>Your audience is ready. Your team deserves the tools. Let's make your next event your most successful one yet.</p>
                        </div>
                    </div>
                    <div className="col-md-12">
                        <LetsCreate />
                    </div>
                </div>
            </div>
        </div>
      </div>

    </div>
  )
}

export default Aboutus
