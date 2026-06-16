import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import zlichekIcon from './images/zlichek-icon.svg';
import zlichekIconActive from './images/zlichek-iconactv.svg';

import zlicengmntIcon from './images/zlicengmnt-icon.svg';
import zlicengmntIconActive from './images/zlicengmnt-iconactv.svg';

import zlicevntdtIcon from './images/zlicevntdt-icon.svg';
import zlicevntdtIconActive from './images/zlicevntdt-iconactv.svg';

import tab1keyprdctImg1 from './images/tab1keyprdct-img1.png';
import tab1keyprdctImg2 from './images/tab1keyprdct-img2.png';
import tab1keyprdctImg3 from './images/tab1keyprdct-img3.png';


const HorizentalTabs = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  const tabs = [
    {
      id: 'tab1',
      title: 'Zlicc Check-In App',
      content: (
        <div className="scndvtb">
          <h6>Frictionless entry. Real-time control. Unforgettable first impressions.</h6>
          <p>The Zlicc Check-In App is designed to make event access seamless and professional-from the moment your attendees arrive. Whether it’s a high-security summit or a high-footfall expo, our smart check-in tools ensure speed, security, and personalization at scale.</p>
          
          <h4><span>Key Features</span></h4>
          <div className="row justify-content-center">
            <div className="col-md-7">
              <ul>
                <li>
                  <h6>QR &amp; RFID Scanning</h6>
                  <p>Fast, touchless entry using mobile QR codes or printed badges.</p>
                </li>
                <li>
                  <h6>On-Spot Badge Printing</h6>
                  <p>Instant badge generation with attendee details and access credentials.</p>
                </li>
                <li>
                  <h6>Facial Recognition Check-In</h6>
                  <p>VIP-level entry for secure zones and special guest flows.</p>
                </li>
                <li>
                  <h6>Multi-Zone Access Control</h6>
                  <p>Manage permissions for areas like lounges, backstage, and F&amp;B counters.</p>
                </li>
                <li>
                  <h6>Offline Mode + Real-Time Sync</h6>
                  <p>Continue check-ins even without internet, with data syncing once connected.</p>
                </li>
              </ul>
            </div>
            <div className="col-md-5 text-center mt-auto pe-md-0">
              <p><img src={tab1keyprdctImg1} className="w-100" alt="Key sideImage" /></p>
            </div>
          </div>
        </div>
      ),
      activeIcon: zlichekIconActive,
      inactiveIcon: zlichekIcon,
    },
    {
      id: 'tab2',
      title: 'Zlicc Engagement App',
      content: (
        <div className="scndvtb">
          <h6>Turn attendees into active participants. Drive real-time interaction.</h6>
          <p>The Zlicc Engagement App is your all-in-one toolkit to make events more fun, memorable, and measurable. Whether it’s a conference, product launch, or hybrid expo, our app adds a layer of interactivity that keeps your audience connected and engaged from start to finish.</p>
          
          <h4><span>Key Features</span></h4>
          <div className="row justify-content-center">
            <div className="col-md-7">
              <ul>
                <li>
                  <h6>Gamification Modules</h6>
                  <p>Leaderboards, quizzes, scavenger hunts, and points-based challenges to boost participation</p>
                </li>
                <li>
                  <h6>Live Polls &amp; Q&amp;A</h6>
                  <p>Real-time audience input during sessions, panels, and keynotes.</p>
                </li>
                <li>
                  <h6>Personalized Agendas & Notifications</h6>
                  <p>Smart scheduling and nudges based on attendee interests.</p>
                </li>
                <li>
                  <h6>Networking & Matchmaking</h6>
                  <p>AI-powered attendee pairing with chat, meeting scheduling, and content sharing.</p>
                </li>
                <li>
                  <h6>Engagement Analytics Dashboard</h6>
                  <p>Track clicks, participation rates, feedback, and more-instantly.</p>
                </li>
              </ul>
            </div>
            <div className="col-md-5 text-center mt-auto pe-md-0">
              <p><img src={tab1keyprdctImg2} className="w-100" alt="Key sideImage" /></p>
            </div>
          </div>
        </div>
      ),
      activeIcon: zlicengmntIconActive,
      inactiveIcon: zlicengmntIcon,
    },
    {
      id: 'tab3',
      title: 'Zlicc Event App',
      content: (
        <div className="scndvtb clmns">
          <h6>Your Branded Event Companion App. Plan smarter. Launch faster. Manage every touchpoint in one place.</h6>
          <p>Give attendees a seamless digital experience with a fully branded app that powers navigation, networking, engagement, and insights-all in real time.</p>
          
          <h4><span>Key Features</span></h4>
          <div className="row justify-content-center">
            <div className="col-md-7">
              <ul>
                <li>
                  <h6>Whitelabelled UI</h6>
                  <p>Fully customizable to match your brand.</p>
                </li>
                <li>
                  <h6>Live Notifications</h6>
                  <p>Send instant updates and alerts.</p>
                </li>
                <li>
                  <h6>Smart Networking</h6>
                  <p>AI-matched attendee connection</p>
                </li>
                <li>
                  <h6>QR Badge Scan</h6>
                  <p>One-tap contact exchange.</p>
                </li>
                <li>
                  <h6>Speaker & Schedule View</h6>
                  <p>Personalized agendas with bios.</p>
                </li>
                <li>
                  <h6>In-App Engagement</h6>
                  <p>Polls, games, quizzes, and more.</p>
                </li>
                <li>
                  <h6>Live Analytics</h6>
                  <p>Real-time insights on user activity.</p>
                </li>
                <li>
                  <h6>Post-Event Follow-Up</h6>
                  <p>Feedback and personalized content delivery.</p>
                </li>
              </ul>
            </div>
            <div className="col-md-5 text-center mt-auto pe-md-0">
              <p><img src={tab1keyprdctImg3} className="w-100" alt="Key sideImage" /></p>
            </div>
          </div>
        </div>
      ),
      activeIcon: zlicevntdtIconActive,
      inactiveIcon: zlicevntdtIcon,
    },
  ];

  return (
    <div className="container scndtbhrzntl p-0 p-lg-3 my-4">
      {/* Tabs for desktop */}

        <div className='scndtabrdr'>
            <ul className="nav nav-tabs border-0 d-none d-md-flex">
                {tabs.map((tab) => (
                <li className="nav-item" key={tab.id}>
                    <button className={`nav-link tab-button ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)} >
                    <img src={activeTab === tab.id ? tab.activeIcon : tab.inactiveIcon} className="tab-icon" alt={tab.title}  />
                    {tab.title}
                    </button>
                </li>
                ))}
            </ul>
       
            {/* Tab content for desktop */}
            <div className="tab-content d-none d-md-block border-0 p-3 p-4">
                {tabs.map((tab) => (
                <div key={tab.id} className={`tab-pane fade ${activeTab === tab.id ? 'show active' : ''}`}>
                    {tab.content}
                </div>
                ))}
            </div>

          {/* Accordion for mobile */}
            <div className="accordion d-md-none" id="accordionTabs">
                {tabs.map((tab) => (
                <div className="accordion-item" key={tab.id}>
                    <h2 className="accordion-header" id={`heading-${tab.id}`}>
                    <button className={`accordion-button d-flex align-items-center gap-2 ${activeTab === tab.id ? '' : 'collapsed'}`}
                        type="button" onClick={() => setActiveTab(tab.id)} >
                        <img src={activeTab === tab.id ? tab.activeIcon : tab.inactiveIcon} className="tab-icon" alt={tab.title} />
                        {tab.title}
                    </button>
                    </h2>
                    <div className={`accordion-collapse collapse ${activeTab === tab.id ? 'show' : ''}`} >
                      <div className="accordion-body">{tab.content}</div>
                    </div>
                </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default HorizentalTabs;
