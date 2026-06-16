import React from "react";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Zlicc brought our event to life—quite literally. From motion-activated games to AR-powered booths, the engagement levels were off the charts. Our sponsors saw record traffic, and attendees had fun at every touchpoint.",
    name: "Chandramohan",
    title: "Founder and CEO - Softech",
  },
  {
    quote:
      "Zlicc's automation suite completely transformed our event operations. From smooth check-ins to real-time attendee tracking, everything just worked flawlessly. We saved hours on manual coordination and gave our clients a truly seamless experience.",
    name: "Rahul Soni",
    title: "Founder and CEO - Hexagon",
  },
  {
    quote:
      "Zlicc's virtual event platform gave us the flexibility, polish, and scale we needed. The 3D environment was a hit, and the built-in analytics helped our clients clearly see the ROI. It felt less like a webinar—and more like a real experience.",
    name: "Shaheen Jehani",
    title: "Founder and CEO - StageArts Live",
  },
  {
    quote:
      "The AI Humanoids became the stars of the show. People queued up—not for merch—but to talk to them. It was like having Iron Man’s Jarvis at your booth.",
    name: "Head of Event Experience",
    title: "Client Organization",
  },
  {
    quote:
      "The AGM was always a regulatory necessity. Zlicc made it a digital success story. Their Virtual Events Suite felt like it was built just for us.",
    name: "Event Operations Head",
    title: "Client Organization",
  }
];

const PrevArrow = ({ onClick }) => (
  <div className="slick-custom-arrow prevcstmarw" onClick={onClick}>
    <FaArrowLeft size={24} color="#fff" />
  </div>
);

const NextArrow = ({ onClick }) => (
  <div className="slick-custom-arrow nextcstmarw" onClick={onClick}>
    <FaArrowRight size={24} color="#fff" />
  </div>
);

const Testimonials = () => {
  const settings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 3,
  slidesToScroll: 3,
  arrows: true,
  fade: false,
  prevArrow: <PrevArrow />,
  nextArrow: <NextArrow />,
  customPaging: (i) => (
    <div className="custom-dot">
      <FaStar />
    </div>
  ),
  appendDots: (dots) => (
    <ul style={{ margin: 0, padding: 0 }}>{dots}</ul>
  ),
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

  return (
    <div className="testmnlsbg">
      <div className="container position-relative  pb-4">
        <Slider {...settings}>
          {testimonials.map((item, idx) => (
            <div key={idx} className="px-2 testimonialcard">
              <div className="testimonial-card text-white rounded-3 p-4 position-relative">
                <p className="mb-0">"{item.quote}"</p>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-15px",
                    left: "30px",
                    width: "0",
                    height: "0",
                    borderLeft: "20px solid transparent",
                    borderRight: "20px solid transparent",
                    borderTop: "20px solid #1f1f1f",
                  }}
                ></div>
              </div>
              <div className="mt-4 ps-4 text-white text-start">
                <h6 className="author-name mb-1">{item.name}</h6>
                <p className="author-title mb-0">{item.title}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;
