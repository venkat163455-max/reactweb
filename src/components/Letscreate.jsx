import React from 'react';
import abtimpctIcon1 from './images/abtimpcticon1.svg';
//import abtimpctIcon2 from './images/abtimpcticon2.svg';
//import abtimpctIcon3 from './images/abtimpcticon3.svg';
import { Link } from 'react-router-dom';


const LetsCreate = () => {
  return (
    <div>
      <div className="row justify-content-center mb-2">
            <div className="col-md-4 text-center">
                <p>
                    <Link to="/" className="book-demo-btn">
                        <span className="icon"> <img src={abtimpctIcon1} alt="Icon1" /> </span>
                        Book a Demo
                    </Link>
                </p>
            </div>

            {/* <div className="col-md-4 text-center">
                <p>
                    <Link to="/" className="book-demo-btn" download>
                        <span className="icon"> <img src={abtimpctIcon2} alt="Icon2" /> </span>
                        Download Product Sheet
                    </Link>
                </p>
            </div>

            <div className="col-md-4 text-center">
                <p>
                    <Link to="/" className="book-demo-btn">
                        <span className="icon"><img src={abtimpctIcon3} alt="Icon3" /> </span>
                        +91-XXX-XXX-XXXX
                    </Link>
                </p>
            </div>  */}
        </div>
    </div>
  )
}

export default LetsCreate
