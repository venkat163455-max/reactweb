import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import careerImg from './images/careerimg.png';
import WhyjoinCareer from './Whyjoincareer';
import JoinCareerList from './Joincareerlist';
import LetsCreate from './Letscreate';

const Career = () => {
  return (
    <div>
      <div className="container-fluid abtusbgclr pt-3 mb-5">
        <div className="container py-1">
            <div className="row justify-content-center align-items-center">
                <div className="col-md-6 my auto">
                    <div className="abtustxt">
                        <h2>Join our Zlicc Team</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                        <Link to="/" className="btn btn-primary btn-lg btndv btnslide brdrdus mt-3 me-auto">Request a demo <FontAwesomeIcon icon={faArrowRight} /></Link>
                    </div>
                </div>
                <div className="col-md-6 text-center text-lg-end">
                    <p><img src={careerImg} alt="abtus hero" /></p>
                </div>
            </div>
        </div>
      </div>  
      <div className='container-fluid'>
        <div className='container'>
            <div className='row justify-content-center'>
                <div className="col-md-12 mb-5">
                    <div className="nmbrtxthd fntppns">
                        <h2><span className='w-md-50 d-block m-auto'>Why join Zlicc?</span></h2>
                        {/* <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p> */}
                    </div>
                </div>
                <div className="col-md-12 mb-5">
                    <WhyjoinCareer />
                </div>
                <div className="col-md-12 mb-5">
                    <div className="nmbrtxthd fntppns">
                        <h2><span className='w-md-50 d-block m-auto'>Open Positions</span></h2>
                        {/* <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p> */}
                    </div>
                </div>
                <div className="col-md-12 mb-5">
                    <JoinCareerList />
                </div>
            </div>
        </div>  
        <div className='row justify-content-center'>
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

export default Career
