import React, { useState, useEffect, useRef } from "react";
import "../../assets/style/CSS/NavbarComponent/NavbarComponent.css";
import resume from "../../assets/files/resume/Punith_AJ_Resume.pdf";

const NavbarComponent = ({
  homeSectionRef,
  servicesSectionRef,
  isServicesInView,
  aboutSectionRef,
  isAboutInView,
  skillsSectionRef,
  isSkillsInView,
  certificateSectionRef,
  isCertificateInView,
  contactSectionRef,
  isContactInView,
  theme,
  onToggleTheme,
}) => {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);

  const hamburgericonref = useRef(null);
  const hamburgermenuref = useRef(null);

  const handleHamburgerClick = () => {
    setIsHamburgerOpen(!isHamburgerOpen);
  };

  const handleScrollTo = (sectionRef) => {
    setIsHamburgerOpen(false);
    sectionRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant" : "smooth",
      block: "start",
    });
  };

  // Detect clicks outside menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        hamburgermenuref.current &&
        !hamburgermenuref.current.contains(event.target) &&
        hamburgericonref.current &&
        !hamburgericonref.current.contains(event.target)
      ) {
        setIsHamburgerOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape" && isHamburgerOpen) {
        setIsHamburgerOpen(false);
        hamburgericonref.current?.focus();
      }
    };
    window.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isHamburgerOpen]);

  return (
    <nav className="navbar">
      <div className="navbar-div">
        <div className="navbar-div-left">
          <button
            type="button"
            className={`navbar-hamburger ${isHamburgerOpen ? "opened" : ""}`}
            onClick={handleHamburgerClick}
            ref={hamburgericonref}
            aria-label={isHamburgerOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isHamburgerOpen}
            aria-controls={isHamburgerOpen ? "portfolio-navigation" : undefined}
          >
            {isHamburgerOpen ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="0" y="0" width="100%" height="3" fill="currentColor" rx="1.5" />
                <rect x="0" y="10" width="100%" height="3" fill="currentColor" rx="1.5" />
                <rect x="0" y="20" width="100%" height="3" fill="currentColor" rx="1.5" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="navbar-heading"
            onClick={() => handleScrollTo(homeSectionRef)}
          >
            {"{ punith.aj.co }"}
          </button>
        </div>

        <div className="navbar-div-right">
          <button
            className="navbar-theme-changer"
            onClick={onToggleTheme}
            title={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            aria-label="Toggle color theme"
          >
            <i
              className={theme === "dark" ? "fas fa-sun" : "fas fa-moon"}
            ></i>
          </button>
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-resume"
          >
            RESUME
          </a>
        </div>
      </div>

      {isHamburgerOpen && (
        <div className="hamburger-menu" id="portfolio-navigation" ref={hamburgermenuref}>
          <ul className="hamburger-menu-options">
            <li
              className={
                isServicesInView
                  ? "hamburger-menu-single-option-list-inview"
                  : "hamburger-menu-single-option-list"
              }
              onClick={() => handleScrollTo(servicesSectionRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleScrollTo(servicesSectionRef);
                }
              }}
            >
              <span
                className={
                  isServicesInView
                    ? "hamburger-menu-single-option-inview-line"
                    : "hamburger-menu-single-option-initial-line"
                }
              ></span>{" "}
              SERVICES
            </li>
            <li
              className={
                isAboutInView
                  ? "hamburger-menu-single-option-list-inview"
                  : "hamburger-menu-single-option-list"
              }
              onClick={() => handleScrollTo(aboutSectionRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleScrollTo(aboutSectionRef);
                }
              }}
            >
              <span
                className={
                  isAboutInView
                    ? "hamburger-menu-single-option-inview-line"
                    : "hamburger-menu-single-option-initial-line"
                }
              ></span>{" "}
              ABOUT
            </li>
            <li
              className={
                isSkillsInView
                  ? "hamburger-menu-single-option-list-inview"
                  : "hamburger-menu-single-option-list"
              }
              onClick={() => handleScrollTo(skillsSectionRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleScrollTo(skillsSectionRef);
                }
              }}
            >
              <span
                className={
                  isSkillsInView
                    ? "hamburger-menu-single-option-inview-line"
                    : "hamburger-menu-single-option-initial-line"
                }
              ></span>{" "}
              SKILLS & EXPERIENCE
            </li>
            <li
              className={
                isCertificateInView
                  ? "hamburger-menu-single-option-list-inview"
                  : "hamburger-menu-single-option-list"
              }
              onClick={() => handleScrollTo(certificateSectionRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleScrollTo(certificateSectionRef);
                }
              }}
            >
              <span
                className={
                  isCertificateInView
                    ? "hamburger-menu-single-option-inview-line"
                    : "hamburger-menu-single-option-initial-line"
                }
              ></span>{" "}
              CERTIFICATE
            </li>
            <li
              className={
                isContactInView
                  ? "hamburger-menu-single-option-list-inview"
                  : "hamburger-menu-single-option-list"
              }
              onClick={() => handleScrollTo(contactSectionRef)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleScrollTo(contactSectionRef);
                }
              }}
            >
              <span
                className={
                  isContactInView
                    ? "hamburger-menu-single-option-inview-line"
                    : "hamburger-menu-single-option-initial-line"
                }
              ></span>{" "}
              GET IN TOUCH
            </li>
          </ul>

          <div className="social-icons">
            <a href="https://www.linkedin.com/in/punith-aj-aa3801190/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" aria-hidden="true"></i></a>
            <a href="https://github.com/Punith1997" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" aria-hidden="true"></i></a>
          </div>
          <p className="footer-text">Coded by Punith AJ</p>
        </div>
      )}
    </nav>
  );
};

export default NavbarComponent;
