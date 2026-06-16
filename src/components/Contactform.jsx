import React from "react";

function ContactForm() {
  return (
    <div className="cntctformbg mb-4">
      <div className="form-container">
        <h4 className="fw-bold text-center mb-4">Experience the Power of Zlicc firsthand today!</h4>
        <form>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">First Name <span className="text-danger">*</span></label>
              <input type="text" className="form-control" placeholder="First Name" required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Last Name <span className="text-danger">*</span></label>
              <input type="text" className="form-control" placeholder="Last Name" required />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Work email <span className="text-danger">*</span></label>
            <input type="email" className="form-control" placeholder="Email" required />
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Country <span className="text-danger">*</span></label>
              <select className="form-select" required>
                <option value="">Select</option>
                <option value="IN">India</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                {/* Add more countries as needed */}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone (no dashes or spaces) <span className="text-danger">*</span></label>
              <input type="tel" className="form-control" placeholder="Phone Number" required />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Company <span className="text-danger">*</span></label>
            <input type="text" className="form-control" placeholder="Company" required />
          </div>

          <div className="mb-3">
            <label className="lblsmltxt d-block">I'm interested in: <span className="text-danger">*</span></label>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="digitalHuman" />
              <label className="form-check-label fw-semibold" htmlFor="digitalHuman">Digital Human Bot</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="engagement" />
              <label className="form-check-label fw-semibold" htmlFor="engagement">Event engagement</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="setup" />
              <label className="form-check-label fw-semibold" htmlFor="setup">Event Setup/ registration</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="checkbox" id="virtual" />
              <label className="form-check-label fw-semibold" htmlFor="virtual">Virtual/Hybrid</label>
            </div>
          </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="agreement" />
            <label className="form-check-label" htmlFor="agreement">
              I agree to receive emails from Zlicc about relevant content, products, and services. I understand that I can manage my communication preferences or unsubscribe at any time.
            </label>
          </div>

          <p className="text-muted form-check-label chklbl mb-4">
            For more details, please refer to our <a href="/">Privacy Policy</a> or <a href="/">Contact Us</a>.
          </p>

          <button type="submit" class="btn submit-btn">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
