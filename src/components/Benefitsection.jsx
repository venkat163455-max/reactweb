import React from 'react';
import image1 from './images/abtbrndplyimg.png';
import abtchkIcon from './images/abtchkicn.png';


// 👇 Define the BenefitsSection inside this same file
const BenefitSection = ({ title, subtitle, image, benefits, buttonText, footerContent }) => {
  return (
    
        <div className="row align-items-center">
          
          {/* Image */}
          <div className="col-md-5 mb-4 mb-md-0">
           <p className="pe-lg-5"><img src={image} alt="Visual" className="img-fluid rounded"
              style={{ maxHeight: '500px', objectFit: 'cover' }} /> </p>
          </div>

          {/* Text and Benefits */}
          <div className="col-md-7 text-dark">
            <div className="abthdvtxt abtbrndtxt">
              <h4 className="fw-bold">{title}</h4>
              <p>{subtitle}</p>
            </div>

            <div className="abtbrndtxt">
              <ul className="list-unstyled">
                {benefits.map((item, index) => (
                  <li key={index} className="mb-2">
                    <span>
                      <img src={abtchkIcon} alt="Check icon" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="cta-button border-0">{buttonText}</button>

            {footerContent  && (
              <p className="mt-4">{footerContent}</p>
            )}
            </div>

            
          </div>
        </div>
  );
};

// 👇 Main Page with two sections using the component above
const DualBenefitsPage = () => {
  return (
    <div>
      <BenefitSection
        title="How Brands Benefit"
        subtitle="Zlicc empowers marketing, event, and experience teams to:"
        image={image1}
        benefits={[
          "Cut cost per interaction through automation and scale",
          "Gain real-time visibility into every attendee’s journey",
          "Replace manual processes with intelligent systems",
          "Prove event ROI with actionable reports and engagement metrics",
          "Elevate brand presence with innovative, tech-led experiences",
        ]}
        buttonText="KNOW MORE!"
        footerContent={
        <>
          Whether you're hosting <strong>200 guests</strong> or <strong>200,000-Zlicc makes</strong> it seamless, impactful, and measurable.
        </>
      }
      /> 
      
    </div>
  );
};

export default DualBenefitsPage;
