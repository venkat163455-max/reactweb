import React, { useState } from "react";

const jobs = [
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 1.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 2.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 3.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 4.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 5.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 6.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
   description: "Full job description for PHP Developer 7.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 8.",
  },
  {
    title: "Senior PHP Developer - 6+ Years",
    locations: "Mumbai | DelhiNCR | Hyderabad",
    description: "Full job description for PHP Developer 9.",
  },
];

const JoinCareerList = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const handleReadMore = (job) => {
    setSelectedJob(job);
    const modal = new window.bootstrap.Modal(document.getElementById("jobModal"));
    modal.show();
  };

  return (
    <>
      <ul className="row list-unstyled">
        {jobs.map((job, index) => (
          <li key={index} className="col-md-4 mb-4">
            <div className="card crercrd p-4 h-100">
              <h5>{job.title}</h5>
              <p>{job.locations}</p>
              <button className="btn btn-link redmre p-0 text-decoration-none p-0" onClick={() => handleReadMore(job)}>
                Read more <span className="ms-1">→</span>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="modal fade" id="jobModal" tabIndex="-1" aria-labelledby="jobModalLabel" aria-hidden="true" >
        <div className="modal-dialog">
          <div className="modal-content">
            {selectedJob && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title" id="jobModalLabel">
                    {selectedJob.title}
                  </h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                  <div class="crermdl p-sm-4">
                    <h5>About Zlicc</h5>
                    <p>At Zlicc, we believe every interaction should drive real outcomes. That means not just engagement, but also measurable ROI, and lasting brand impact.<br />	
                      We bring the science of automation together with the soul of human interaction—creating experiences that are intuitive, intelligent, and unforgettable</p>
                      
                    <h5>Summary</h5>
                    <p>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen.</p>
                    
                    <h5>Responsibilities</h5>
                    <ul>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.</li>
                    </ul>
                    
                    <h5>Requirements</h5>
                    <ul>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing and typesetting industry.&nbsp;</li>
                    </ul>
                    
                    <h5>Skills</h5>
                    <ul>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing/li&gt;
                      </li><li>Lorem Ipsum&nbsp;is simply dummy text of the printing</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing</li>
                      <li>Lorem Ipsum&nbsp;is simply dummy text of the printing</li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      </>
  );
};

export default JoinCareerList;
