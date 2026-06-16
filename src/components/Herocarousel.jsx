import React from "react";
import heroslide1 from './images/slide01.jpg';
import heroslide2 from './images/slide02.png';
import heroslide3 from './images/slide03.png';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const Herocarousel = () => {

    //Logos Sliding

    const settings = {
        dots: false,
        arrows: false,
        cssEase: 'linear',
        infinite: true,
        speed: 2000,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,
        pauseOnHover: false,
        pauseOnFocus: false,
        responsive: [
        { breakpoint: 1024, settings: { slidesToShow: 4 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } }
        ]
    };

    const logos = [
        "clint-logo1.png",
        "clint-logo2.png",
        "clint-logo3.png",
        "clint-logo4.png",
        "clint-logo5.png",
        "clint-logo6.png",
        "clint-logo7.png"
    ];


  return (
    <div>
        <div className="row justify-content-start">
            <div className="col-12 p-0 mb-5">
                <div id="heroCarousel" className="carousel slide carousel-fade sldcrsle" data-bs-ride="carousel" >
                    {/* Indicators */}
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>

                    {/* Slides */}
                    <div className="carousel-inner">
                        <div className="carousel-item frsrslde active" data-bs-interval="3000">
                            <img src={heroslide1} className="d-none d-lg-block w-100" alt="Slide 1" />
                        <div className="container">
                            <div className="carousel-caption text-start">
                            <div className="row justify-content-start">
                                <div className="col-md-7">
                                <h1 className="display-4 txtshadw"> Smarter Experiences.<br /> Measurable Impact.  </h1>
                                <p className="wtlead txtshadw02">
                                    Zlicc blends AI, automation, and creative tech to help brands
                                    connect better, operate smarter, and prove ROI-at every
                                    touchpoint.
                                </p>
                                <Link to='/company/contactus' className="btn btn-primary btn-lg btndv btnslide mt-3" >
                                    Request a demo <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                                </div>
                            </div>
                            </div>
                            </div>
                        </div>

                        <div className="carousel-item scndslde" data-bs-interval="3000">
                            <img src={heroslide2} className="d-none d-lg-block w-100" alt="Slide 2"  />
                            <div className="carousel-caption text-start">
                            <div className="row justify-content-start">
                                <div className="col-md-7">
                                <h1 className="display-4 txtclrblk"> Automate Experiences, <br />
                                    Without Losing <br /> the Human Touch
                                </h1>
                                <p className="txtclrblk"> From check-in to follow-ups, Zlicc simplifies <br />
                                    operations while keeping engagement warm, <br /> personal, and on-brand.
                                </p>
                                <Link to='/company/contactus' className="btn btn-primary btn-lg btndv sldbtn2 ms-0 mt-3">
                                    Request a demo <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>

                        <div className="carousel-item thrdslde" data-bs-interval="3000">
                            <img src={heroslide3} className="d-none d-lg-block w-100" alt="Slide 3" />
                            <div className="carousel-caption text-start">
                            <div className="row justify-content-start">
                                <div className="col-md-7">
                                <h1 className="display-4 txtclrblk"> Create Moments People <br /> Remember (and Share) </h1>
                                <p className="txtclrblk"> Gamified touchpoints, digital humans, AR/VR - <br />
                                    Zlicc makes your event the one people talk about.
                                </p>
                                <Link to='/company/contactus' className="btn btn-primary btn-lg btndv btnslide mt-3">
                                    Request a demo <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div> 
                </div>
            </div>

            <div className="col-12 p-0 mb-5">
               <div className="sldslkpd mb-5">
                    <Slider {...settings}>
                        {logos.map((logo, index) => (
                            <div key={index} className="sldpd">
                                <img src={`/logos/${logo}`} alt={`Client Logo ${index + 1}`} style={logo === "clint-logo7.png" ? { height: "70px", width: "auto" } : {}} />
                            </div>
                        ))}
                    </Slider>      
                </div>
            </div>
        </div>
    </div>
  )
}

export default Herocarousel





