import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import wyjnIcon1 from './images/wyjnicon1.svg';
import wyjnIcon2 from './images/wyjnicon2.svg';
import wyjnIcon3 from './images/wyjnicon3.svg';

export default function WhyjoinCareer() {
  const features = [
    {
      icon: wyjnIcon1,
      alt: 'Our people Icon',
      title: 'Our people',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
      icon: wyjnIcon2,
      alt: 'Our mission Icon',
      title: 'Our mission',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
      icon: wyjnIcon3,
      alt: 'Our technology Icon',
      title: 'Our technology',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
  ];

  return (
        <div className="row g-4 justify-content-center text-center">
            {features.map((feature, index) => (
                <div className="col-md-4" key={index}>
                    <div className="dvprmsbg p-sm-4">
                    <div className='carercrcle-bg abtgrn mx-auto'>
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
