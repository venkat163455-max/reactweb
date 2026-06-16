import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import IndWeServeIcon1 from './images/serve-icon1.svg';
import IndWeServeIcon2 from './images/serve-icon2.svg';
import IndWeServeIcon3 from './images/serve-icon3.svg';

export default function Industriesserve() {
  const features = [
    {
      icon: IndWeServeIcon1,
      alt: 'Smart Registration',
      text: 'Smart registration with branded microsites, mobile apps & QR badges',
    },
    {
      icon: IndWeServeIcon2,
      alt: 'Secure Check-In',
      text: 'Seamless check-in & secure access with RFID & facial recognition',
    },
    {
      icon: IndWeServeIcon3,
      alt: 'WhatsApp Alerts',
      text: 'Real-time WhatsApp communication & alerts',
    },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4 text-center">
        {features.map((feature, index) => (
          <div className="col-md-4" key={index}>
            <div className="bgbox h-100">
              <div className='icon-bg'>
                <img src={feature.icon} alt={feature.alt} className="mb-3" />
                <p>{feature.text}</p>
               </div>
            </div>  
          </div>
        ))}
      </div>
    </div>
  );
}
