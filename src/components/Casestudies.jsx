import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

const CaseStudies = () => {
  const cardData = [
    {
      text: "Purpose-built tools to plug directly into your event strategy. Use standalone or integrate seamlessly with Zlicc's ecosystem.",
      link: "#"
    },
    {
      text: "Enhancing attendee engagement, automating booth assistance, and optimizing lead generation through AI-powered interactive avatars.",
      link: "#"
    },
    {
      text: "Hosting an Annual General Meeting (AGM) at this scale isn't just about delivering updates. It's about precision, compliance, and trust...",
      link: "#"
    },
    {
      text: "Attracting thousands of attendees, hundreds of booths, and multiple stages, the client sought to go far beyond traditional event formats. Their objectives were ambitious:",
      link: "#"
    }
  ];

  return (
    <div className="container mb-3">
      <div className="row justify-centent-center g-3 dvblkbg p-4 rounded-4">
        {cardData.map((card, index) => (
          <div className="col-12 col-md text-white rgtbrdr" key={index}>
            <div className="h-100 d-flex flex-column justify-content-between">
              <p>{card.text}</p>
              <a href={card.link} className="lrnmre text-info text-decoration-none">
                Learn more <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='ps-1'/>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
