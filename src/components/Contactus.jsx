import React from 'react';
import cntctbnrimg from './images/3dcntctimg.png';
import cntlctnicon from './images/cntlctnicon.svg';
import tmeicon from './images/tmeicon.svg';
import ContactForm from './Contactform';

const Contactus = () => {
  return (
    <div>
      <div className="container-fluid cntctbnrbg pt-4">
        <div className="container py-4">
          {/* Text Section */}
          <div className="row justify-content-center align-items-center">
						<div className="col-md-7 my auto">
              <div className="asdcntxt">
                <p>Smart Check-Ins &amp; Attendee Tracking</p>
                <p>AI-Powered Lead Capture &amp; Qualification</p>
                <p>Real-Time Engagement Analytics</p>
                <p>Automated Follow-Ups with Personalized Content</p>
              </div>
            </div>

            {/* Image Section */}
            <div className="col-md-5">
              <img src={cntctbnrimg} alt="Customer Support AI" className="img-fluid" />
            </div>
            </div>
          </div>
      </div>

      <div className="container pt-5">
        <div className="container py-4">  
          <div className="row justify-content-center align-items-center">
            <div className="col-12">
              <div className='row justify-content-center'>
                <div className='col-sm-12 col-lg-5 mb-auto'>
                  <div className="cntctadres">
                    <h3>Connect with us to simplify your<br className="d-md-block" /> events and amplify your impact. <br /><span className="brdrbtm">&nbsp;</span></h3>
                    <p>Have a inquiry or some feedback for us? Fill out the form below to contact our team.</p>
                    
                    <div className="dvadrs">
                      <ul>
                        <li>
                          <div className="lctnicn">
                            <div className="dvicnbg">
                              <img src={cntlctnicon} alt="Location" />
                            </div>
                          </div>	
                          <div className="lctnicn">
                            <h5>Our Locations</h5>
                            <p>Mumbai, Delhi and Hyderabad</p>
                          </div>	
                        </li>	
                        {/* <!-- <li>
                          <div className="lctnicn">
                            <div className="dvicnbg wtclr">
                              <img src="images/pneicon.svg" alt="images" />
                            </div>
                          </div>
                          <div className="lctnicn">
                            <h5>Phone Number</h5>
                            <p>Mobile: (+91) - 98101-84718<br/>
                              Email: info@zlicc.com</p>
                          </div>	
                        </li>--> */}
                        <li>
                          <div className="lctnicn">
                            <div className="dvicnbg wtclr">
                              <img src={tmeicon} alt="images" />
                            </div>
                          </div>	
                          <div className="lctnicn">
                            <h5>Hours of Operation</h5>
                            <p>Monday - Friday: 09:00 - 20:00<br />
                              Sunday &amp; Saturday: 10:30 - 22:00</p>
                          </div>	
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className='col-sm-12 col-lg-7 mb-auto'>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contactus
