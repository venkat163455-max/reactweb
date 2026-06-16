import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import WtofrIcon1 from './images/wtofricon1.svg';
import WtofrIcon2 from './images/wtofricon2.svg';
import WtofrIcon3 from './images/wtofricon3.svg';
import WtofrIcon4 from './images/wtofricon4.svg';
import WtofrIcon5 from './images/wtofricon5.svg';

export default function AboutWhatweoffer() {
  const features = [
    {
      icon: WtofrIcon1,
      alt: 'Event & Expo Icon',
      title: 'Event & Expo Automation',
      text: 'Automate check-ins, registrations, lead capture, and reporting - all from one dashboard.',
    },
    {
      icon: WtofrIcon2,
      alt: 'AI Humanoid Icon',
      title: 'AI Humanoid Assistants',
      text: 'Hyper-realistic brand avatars that offer real-time multilingual support, guidance, and engagement-online or on-ground.',
    },
    {
      icon: WtofrIcon3,
      alt: 'Virtual & Hybrid Icon',
      title: 'Virtual & Hybrid Events',
      text: 'Beautifully branded 3D environments, seamless live sessions, and intelligent networking.',
    },
    {
      icon: WtofrIcon4,
      alt: 'Engagement Tools Icon',
      title: 'Engagement Tools & Gamification',
      text: 'Touchless tech, interactive games, motion-based displays, and real-time social walls.',
    },
    {
      icon: WtofrIcon5,
      alt: 'Insight-Driven Icon',
      title: 'Insight-Driven Lead Gen',
      text: "Every interaction is tracked, measured, and turned into meaningful data-so you always know what's working.",
    },
  ];

  return (
    
      <div className="row g-4 justify-content-center text-center">
          {features.map((feature, index) => (
              <div className="col-md-4" key={index}>
                  <div className="abticnbglst">
                  <div className='abticon-bg abtgrn mx-auto'>
                      <img src={feature.icon} alt={feature.alt} className="mb-3" />
                  </div>
                  <h5>{feature.title}</h5>
                  <p>{feature.text}</p>
                  </div>  
              </div>
          ))}
      </div>
  );
}
