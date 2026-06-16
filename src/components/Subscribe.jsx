import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Subscribe() {
  return (
    <div className="subfrmbg">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-md-5 mb-3 mb-md-0">
            <h5 className="frmhdtxt mb-0">
              Subscribe to stay tuned for new web design and latest updates. Let's do it!
            </h5>
          </div>
          <div className="col-md-5">
            <form className="mb-0">
              <div className="dvform input-group overflow-hidden">
              <input type="email" className="form-control" placeholder="Enter your email Address" />
              <button className="btn subscribe-btn" type="button">Subscribe</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
