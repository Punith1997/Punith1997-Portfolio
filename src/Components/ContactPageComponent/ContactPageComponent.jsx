import React, { useState, useEffect } from "react";
import "../../assets/style/CSS/ContactPageComponent/ContactPageComponent.css";

const ContactPageComponent = () => {
  return (
    <div className="contact-page-div">
      <div className="contact-page-content-div">
        <span className="contact-page-heading-span">GET IN TOUCH</span>
        <p className="contact-page-info-paragraph">
          I'm eager to join a collaborative team where I can contribute my
          skills and learn from others. If you have an exciting project, let's
          discuss how I can be a valuable asset. I'm actively seeking a new
          opportunity to apply my skills and continue growing!
        </p>
        <a
          className="contact-page-hello-button-div"
          href="mailto:punith1097@gmail.com"
        >
          <span className="contact-page-hello-button-span">Say Hello</span>
        </a>

        <div className="contact-page-social-icons">
          {/* <i className="fab fa-facebook"></i> */}
          {/* <i className="fab fa-twitter"></i> */}
          <a href="https://www.linkedin.com/in/punith-aj-aa3801190/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" aria-hidden="true"></i></a>
          {/* <i className="fab fa-instagram"></i> */}
          <a href="https://github.com/Punith1997" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" aria-hidden="true"></i></a>
        </div>

        <p>
          Designed and Coded by{" "}
          <a href="https://www.linkedin.com/in/punith-aj-aa3801190/" target="_blank" rel="noopener noreferrer"><span>Punith AJ</span></a>{" "}
          . Built with React, Module CSS, and Deployed with GitHub Pages.
        </p>
      </div>
    </div>
  );
};

export default ContactPageComponent;
