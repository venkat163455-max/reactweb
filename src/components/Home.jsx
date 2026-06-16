
import React from 'react'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import HeroCarousel from './Herocarousel';
import VerticalTabs from './Verticaltabs';
import HorizentalTabs from './Horizentaltabs';
import CaseStudies from './Casestudies';
import Testimonials from './Testimonials';
import zlcemprImg1 from './images/zlc-empr-img.png';
import zlcemprImg2 from './images/zlc-empr-img2.png';
import IndustriesServe from './Industriesserve';




function Home() {
  return (
    <div>
      <div className='container-fluid'>
        <HeroCarousel />

        <div className='container'>
          <div className='row justify-content-center'>
            <div className="col-12 mb-5">
              <div className="nmbrtxthd">
                <h2><span>The Numbers Behind the Magic</span></h2>
                <p>Every stat tells a story of smarter engagement. We don't just create moments-we track the impact they make.</p>
              </div>
            </div>
            <div className="col-sm-12 col-lg-12 pt-2 pb-5 mb-5">
              <div className="row">
                <div className="col-sm-6 col-lg-3 pe-lg-0">
                  <div className="numrmgctxts dvlne1">
                    <h5>27</h5>
                    <p>specialists</p>
                  </div>
                </div>
                <div className="col-sm-6 col-lg-3 pe-lg-0 ps-lg-0">
                  <div className="numrmgctxts">
                    <h5>200+</h5>
                    <p>years of team experience</p>
                  </div>
                </div>
                <div className="col-sm-6 col-lg-3 pe-lg-0 ps-lg-0">
                  <div className="numrmgctxts">
                    <h5>30K+</h5>
                    <p>hours of events managed</p>
                  </div>
                </div>
                <div className="col-sm-6 col-lg-3 ps-lg-0">
                  <div className="numrmgctxts dvlne4">
                    <h5>24/7</h5>
                    <p>customer support</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-lg-10 pt-2 pb-5">
              <div className="nmbrtxthd">
                <h2><span>Solutions Overview</span></h2>
                <p>Zlicc offers intelligent, easy-to-integrate digital solutions that help brands engage better, scale smarter, and deliver measurable impact across every touchpoint.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
        <div className='container-fluid'>
          <div className='row justify-content-center mb-5'>
            <div className="col-sm-12 p-0 mb-5">
                <VerticalTabs />
            </div>
          </div>
          <div className='container'>
            <div className='row justify-content-center'>
              <div className="col-12 mb-5">
                <div className="nmbrtxthd">
                    <h2><span>Key Products</span></h2>
                    <p>Zlicc delivers intelligent, AI-powered solutions designed to make every interaction count. Whether you're hosting a global event or running an internal summit, our tools simplify operations, elevate experiences, and help you get more ROI from every effort.</p>
                </div>
              </div>
              <div className="col-sm-12 p-0 mb-5">
                  <HorizentalTabs />
              </div>
              <div className="col-12 mb-5">
                <div className="nmbrtxthd">
                    <h2><span>Case Studies</span></h2>
                    <p>Real brands. Real results.<br/> See how Zlicc is transforming experiences across industries.</p>
                </div>
              </div>
              <div className="col-sm-12 p-0 mb-5">
                  <CaseStudies />
              </div>
              <div className="col-12 mb-5">
                <div className="nmbrtxthd">
                    <h2><span>Testimonials</span></h2>
                    <p>Real impact. Real voices.<br/> Real voices. Hear what our clients say about working with Zlicc.</p>
                </div>
              </div>
              <div className="col-sm-12 p-0 mb-5">
                  <Testimonials />
              </div>
              <div className="col-sm-12 pt-2 mb-5">
                <div className="mb-3">
                  <div className="row justify-content-center">
                    <div className="col-md-6">
                      <p><img src={zlcemprImg1} alt="Emppr" /></p>
                    </div>
                    <div className="col-md-6">
                    .	<div className="dvasdcnt">
                        <h4>Industries We Empower</h4>
                        <h6>Custom-fit solutions for every industry. Impact where it matters most.</h6>
                        <p>Zlicc's digital engagement platforms are built to scale across sectors-helping brands drive deeper interactions, smarter automation, and measurable RoI. Whether you're hosting a global conference or launching the next big product, we've got the tools to make it unforgettable.</p>
                        <p>From events to education, finance to healthcare - explore how we transform engagement in your world.<br/> Across all industries our brand partners leverage us to</p>
                        <p><img src={zlcemprImg2} alt="images" style={{width:'200px'}} /></p>
                        <p><Link to="/" className="btn btn-primary btn-lg btndv btnslide mt-3">Know More!  <FontAwesomeIcon icon={faArrowRight} className="ps-2" /></Link></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-10 mb-2">
                <div className="nmbrtxthd">
                    <h2><span>Industries We Serve</span></h2>
                    <p>Zlicc solutions are built for flexibility, scale, and relevance across sectors. Whether you're launching a product, hosting a summit, or running a global expo, we help you stand out.</p>
                </div>
              </div>
              <div className="col-sm-12 col-md-12 p-0 mb-5">
                  <IndustriesServe />
              </div>
            </div>
          </div>
        </div>
    </div>
    
  )
}

export default Home

