import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import vrtab1icon1 from './images/icon1.svg';
import vrtab1icon2 from './images/icon2.svg';
import vrtab1icon3 from './images/icon3.svg';
import vrtab1icon4 from './images/icon4.svg';
import vrtab1icon5 from './images/icon5.svg';

import vrtab2icon1 from './images/ai-icon1.svg';
import vrtab2icon2 from './images/ai-icon2.svg';
import vrtab2icon3 from './images/ai-icon3.svg';
import vrtab2icon4 from './images/ai-icon4.svg';
import vrtab2icon5 from './images/ai-icon5.svg';

import vrtab3icon1 from './images/brand-icon1.svg';
import vrtab3icon2 from './images/brand-icon2.svg';
import vrtab3icon3 from './images/brand-icon3.svg';
import vrtab3icon4 from './images/brand-icon4.svg';
import vrtab3icon5 from './images/brand-icon5.svg';

import vrtab4icon1 from './images/virtual-icon1.svg';
import vrtab4icon2 from './images/virtual-icon2.svg';
import vrtab4icon3 from './images/virtual-icon3.svg';
import vrtab4icon4 from './images/virtual-icon4.svg';
import vrtab4icon5 from './images/virtual-icon5.svg';




const tabs = [
  {
    id: "vrtcaltab1",
    title: (
      <>
        Event &amp; Expo Automation Suite <FontAwesomeIcon icon={faArrowRight} className="ms-2 d-none d-md-block" /> 
      </>
    ),
    content:(
        <div className="dvtabvrtcl">
            <div className="dvtab1cnt pb-3">
                <p><span>Automate your entire event lifecycle - from registration to reporting.</span></p>
                <p>Designed for efficiency and engagement, our all-in-one suite simplifies planning and supercharges attendee experience.</p>
            </div>
            <div className="row justify-content-center text-center cnticnlst">
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab1icon1} alt="icon" className="feature-icon" />
                    </div>
                    <p>Smart registration with branded microsites, mobile apps &amp; QR badges</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab1icon2} alt="icon" className="feature-icon" />
                    </div>
                    <p>Seamless check-in &amp; secure access with RFID &amp; facial recognition</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab1icon3} alt="icon" className="feature-icon" />
                    </div>
                    <p>Real-time WhatsApp communication &amp; alerts</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab1icon4} alt="icon" className="feature-icon" />
                    </div>
                    <p>AI matchmaking for personalized networking &amp; content delivery</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab1icon5} alt="icon" className="feature-icon" />
                    </div>
                    <p>Live analytics &amp; heatmaps for performance insights</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <Link to="/" className="btn btn-primary btn-lg btndv btnslide mt-3">Know More! <FontAwesomeIcon icon={faArrowRight} className="ps-2" /></Link>
                </div>
            </div>
        </div>  
    ),
  },
  {
    id: "vrtcaltab2",
    title: (
      <>
        AI-Humanoids &amp; Digital Conversation <FontAwesomeIcon icon={faArrowRight} className="ms-2 d-none d-md-block" />
      </>
    ),
    content: (
        <div className="dvtabvrtcl">
            <div className="dvtab1cnt pb-3">
                <p><span>Give your brand a voice-and a face.</span></p>
                <p>Hyper-realistic AI avatars that can engage, assist, and convert across digital and physical environments.</p>
            </div>
            <div className="row justify-content-center text-center cnticnlst">
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab2icon1} alt="icon" className="feature-icon" />
                    </div>
                    <p>Real-time, human-like conversations in multiple Indian languages</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab2icon2} alt="icon" className="feature-icon" />
                    </div>
                    <p>Customizable avatars that match your brand tone, attire &amp; gestures</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab2icon3} alt="icon" className="feature-icon" />
                    </div>
                    <p>Trained on your content: websites, PDFs, product docs</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab2icon4} alt="icon" className="feature-icon" />
                    </div>
                    <p>Available 24/7 across kiosks, apps, AR/VR &amp; websites</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                       <img src={vrtab2icon5} alt="icon" className="feature-icon" />
                    </div>
                    <p>CRM, WhatsApp, and analytics integration for full funnel visibility</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <Link to="/" className="btn btn-primary btn-lg btndv btnslide mt-3">Know More! <FontAwesomeIcon icon={faArrowRight} className="ps-2" /></Link>
                </div>
            </div>
        </div>
    ),
  },
  {
    id: "vrtcaltab3",
    title: (
      <>
        Virtual &amp; Hybrid Events <FontAwesomeIcon icon={faArrowRight} className="ms-2 d-none d-md-block" />
      </>
    ),
    content: (
        <div className="dvtabvrtcl">
            <div className="dvtab1cnt pb-3">
                <p><span>Reimagine your online presence with branded, high-converting digital venues.</span></p>
                <p>Whether you’re hosting virtual conferences or hybrid expos, Zlicc creates immersive experiences that feel anything but generic.</p>
            </div>
            <div className="row justify-content-center text-center cnticnlst">
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab3icon1} alt="icon" className="feature-icon" />
                    </div>
                    <p>Fully branded 3D event platforms, auditoriums, and booths</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab3icon2} alt="icon" className="feature-icon" />
                    </div>
                    <p>Live streaming + on-demand content across multiple languages</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab3icon3} alt="icon" className="feature-icon" />
                    </div>
                    <p>AI-driven matchmaking &amp; virtual networking lounges</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab3icon4} alt="icon" className="feature-icon" />
                    </div>
                    <p>Dashboards &amp; audience heatmaps for real-time insight</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                       <img src={vrtab3icon5} alt="icon" className="feature-icon" />
                    </div>
                    <p>End-to-end support: from platform to production</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <Link to="/" className="btn btn-primary btn-lg btndv mt-3">Know More! <FontAwesomeIcon icon={faArrowRight} className="ps-2" /></Link>
                </div>
            </div>
        </div>
    ),
  },
  {
    id: "vrtcaltab4",
    title: (
      <>
        Brand Tech &amp; Engagement Tools <FontAwesomeIcon icon={faArrowRight} className="ms-2 d-none d-md-block" />
      </>
    ),
    content: (
        <div className="dvtabvrtcl">
            <div className="dvtab1cnt pb-3">
                <p><span>Experiential tech that turns passive viewers into active participants.</span></p>
                <p>From AR games to interactive walls, we turn your event into a playground for brand connection.</p>
            </div>
            <div className="row justify-content-center text-center cnticnlst">
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab4icon1} alt="icon" className="feature-icon" />
                    </div>
                    <p>AR/VR/MR zones for immersive product storytelling</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab4icon2} alt="icon" className="feature-icon" />
                    </div>
                    <p>AI selfie booths with auto hashtagging and post-event reels</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                       <img src={vrtab4icon3} alt="icon" className="feature-icon" />
                    </div>
                    <p>Gamified leaderboards, quizzes, and gesture-based games</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                        <img src={vrtab4icon4} alt="icon" className="feature-icon" />
                    </div>
                    <p>Touchless motion-based content navigation</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <div className="icon-bg mx-auto">
                       <img src={vrtab4icon5} alt="icon" className="feature-icon" />
                    </div>
                    <p>Live content walls that visualize audience reactions &amp; inputs</p>
                </div>
                <div className="col-md-6 col-lg-4 feature-card mb-3">
                    <Link to="/" className="btn btn-primary btn-lg btndv mt-3">Know More! <FontAwesomeIcon icon={faArrowRight} className="ps-2" /></Link>
                </div>
            </div>
        </div>
    ),
  },
];



export default function VerticalTabs() {
   const [activeTab, setActiveTab] = useState("vrtcaltab1");

  return (
    <div className="container-fluid sltionsbg">
      <div className="row justify-content-center">
        {/* Desktop: Vertical Tabs */}
        <div className="col-md-4 d-none d-md-block dvbgtabclr">
            <h3 className="ps-4">Top Features</h3>
            <div className="nav flex-column nav-pills" role="tablist">
                {tabs.map((tab) => (
                <button key={tab.id}  className={`nav-link ${activeTab === tab.id ? "active" : ""}`}  onClick={() => setActiveTab(tab.id)}>
                {tab.title}
                </button>
                ))}
            </div>
        </div>

        <div className="col-md-8 d-none d-md-block">
            <div className="tab-content p-4 border-0 rounded">
                {tabs.map((tab) => (
                <div key={tab.id} className={`tab-pane fade ${ activeTab === tab.id ? "show active" : "" }`}>
                    {tab.content}
                </div>
                ))}
            </div>
        </div>

        {/* Mobile: Accordion */}
        <div className="d-md-none">
          <div className="accordion" id="mobileAccordion">
            {tabs.map((tab, idx) => (
                <div className="accordion-item" key={tab.id}>
                <h2 className="accordion-header" id={`heading${idx}`}>
                    <button className={`accordion-button ${ activeTab === tab.id ? "" : "collapsed" }`}
                        type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${idx}`}
                        aria-expanded={activeTab === tab.id}
                        aria-controls={`collapse${idx}`}
                        onClick={() => setActiveTab(tab.id)}>
                        {tab.title}
                     </button>
                </h2>
                <div id={`collapse${idx}`} className={`accordion-collapse collapse ${ activeTab === tab.id ? "show" : "" }`}
                  aria-labelledby={`heading${idx}`} data-bs-parent="#mobileAccordion">
                  <div className="accordion-body">{tab.content}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
