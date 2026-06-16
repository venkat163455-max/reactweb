import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import abtprmsIcon1 from './images/abtprmsicon1.svg';
import abtprmsIcon2 from './images/abtprmsicon2.svg';
import abtprmsIcon3 from './images/abtprmsicon3.svg';
import abtprmsIcon4 from './images/abtprmsicon4.svg';

export default function AboutOurpromis() {
  const features = [
    {
      icon: abtprmsIcon1,
      alt: 'Reliability Icon',
      title: 'Reliability & Assurance',
      text: 'With enterprise-grade platforms and a hands-on support team, you can count on smooth rollouts, real-time control, and secure data flows.',
    },
    {
      icon: abtprmsIcon2,
      alt: 'Operational Icon',
      title: 'Operational Efficiency',
      text: 'Automate manual tasks, streamline workflows, and reduce overheads without compromising on experience.',
    },
    {
      icon: abtprmsIcon3,
      alt: 'Return on Engagement Icon',
      title: 'Return on Engagement & Investment',
      text: 'We offer a wide range of educational products and services.',
    },
    {
      icon: abtprmsIcon4,
      alt: 'Smart Experiences Icon',
      //title: 'Smart Experiences, Tailored for You',
      title:(
        <>
         Smart Experiences,<br/>Tailored for You
        </>
      ),
      text: 'Custom branded, audience-ready, insight-rich solutions—backed by industry experts who understand your goals.',
    },
  ];

  return (
    <div className="container p-lg-0">
        <div className="row g-4 justify-content-center text-center">
            {features.map((feature, index) => (
                <div className="col-md-6" key={index}>
                    <div className="dvprmsbg">
                    <div className='icon-bg mx-auto mx-auto'>
                        <img src={feature.icon} alt={feature.alt} className="mb-3" />
                    </div>
                    <h5>{feature.title}</h5>
                    <p>{feature.text}</p>
                    </div>  
                </div>
            ))}
        </div>
    </div>
  );
}
