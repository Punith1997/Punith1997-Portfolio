// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vitejs.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // export default App

// import React, { useState, useEffect, useRef } from "react";

// import NavbarComponent from "./Components/NavbarComponent/NavbarComponent";
// import HomePageComponent from "./Components/HomePageComponent/HomePageComponent";
// import ServicesPageComponent from "./Components/ServicesPageComponent/ServicesPageComponent";
// import AboutPageComponent from "./Components/AboutPageComponent/AboutPageComponent";
// import SkillsPageComponent from "./Components/SkillsPageComponent/SkillsPageComponent";
// import CertificatePageComponent from "./Components/CertificatePageComponent/CertificatePageComponent";
// import ContactPageComponent from "./Components/ContactPageComponent/ContactPageComponent";

// import "../src/assets/style/CSS/App/App.css";

// const App = () => {
//   const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
//   const [isServicesInView, setIsServicesInView] = useState(false);
//   const [isAboutInView, setIsAboutInView] = useState(false);
//   const [isSkillsInView, setIsSkillsInView] = useState(false);
//   const [isCertificateInView, setIsCertificateInView] = useState(false);
//   const [isContactInView, setIsContactInView] = useState(false);
//   const servicesSectionRef = useRef(null);
//   const aboutSectionRef = useRef(null);
//   const skillsSectionRef = useRef(null);
//   const certificateSectionRef = useRef(null);
//   const contactSectionRef = useRef(null);

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       // console.log(e.pageX, e.pageY , e.pageY  - (Math.floor(e.pageY / window.innerHeight) * window.innerHeight),"nnnnnnnnn");
//       // console.log(servicesSectionRef.current, "sssssssssssssssssssss")
//       // setHoverPosition({ x: e.pageX, y: (e.pageY  - (Math.floor(e.pageY / (window.innerHeight)) * window.innerHeight))});
//       setHoverPosition({ x: e.x, y: e.y });
//     };

//     document.body.addEventListener("mousemove", handleMouseMove);

//     return () => {
//       document.body.removeEventListener("mousemove", handleMouseMove);
//     };
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       let servicesInView = false;
//       let aboutInView = false;
//       let skillsInView = false;
//       let certificateInView = false;
//       let contactInView = false;

//       if (servicesSectionRef.current) {
//         const servicesRect = servicesSectionRef.current.getBoundingClientRect();
//         // servicesInView = servicesRect.top < window.innerHeight * 0.5 && servicesRect.bottom > 0;
//         servicesInView = servicesRect.top < window.innerHeight / 1.8;
//       }

//       if (aboutSectionRef.current) {
//         const aboutRect = aboutSectionRef.current.getBoundingClientRect();
//         // aboutInView = aboutRect.top < window.innerHeight * 0.5 && aboutRect.bottom > 0;
//         aboutInView = aboutRect.top < window.innerHeight / 1.8;
//       }

//       if (skillsSectionRef.current) {
//         const skillsRect = skillsSectionRef.current.getBoundingClientRect();
//         // aboutInView = skillsRect.top < window.innerHeight * 0.5 && skillsRect.bottom > 0;
//         skillsInView = skillsRect.top < window.innerHeight / 1.8;
//       }

//       if (certificateSectionRef.current) {
//         const certificateRect =
//           certificateSectionRef.current.getBoundingClientRect();
//         // aboutInView = certificateRect.top < window.innerHeight * 0.5 && certificateRect.bottom > 0;
//         certificateInView = certificateRect.top < window.innerHeight / 1.8;
//       }

//       if (contactSectionRef.current) {
//         const contactRect = contactSectionRef.current.getBoundingClientRect();
//         // aboutInView = contactRect.top < window.innerHeight * 0.5 && contactRect.bottom > 0;
//         contactInView = contactRect.top < window.innerHeight / 1.8;
//       }

//       if (contactInView) {
//         setIsServicesInView(false);
//         setIsAboutInView(false);
//         setIsCertificateInView(false);
//         setIsSkillsInView(false);
//         setIsContactInView(true);
//       } else if (certificateInView) {
//         setIsServicesInView(false);
//         setIsAboutInView(false);
//         setIsCertificateInView(true);
//         setIsSkillsInView(false);
//         setIsContactInView(false);
//       } else if (skillsInView) {
//         setIsServicesInView(false);
//         setIsAboutInView(false);
//         setIsCertificateInView(false);
//         setIsSkillsInView(true);
//         setIsContactInView(false);
//       } else if (aboutInView) {
//         setIsServicesInView(false);
//         setIsSkillsInView(false);
//         setIsAboutInView(true);
//         setIsCertificateInView(false);
//         setIsContactInView(false);
//       } else if (servicesInView) {
//         setIsServicesInView(true);
//         setIsAboutInView(false);
//         setIsSkillsInView(false);
//         setIsCertificateInView(false);
//         setIsContactInView(false);
//       } else {
//         setIsServicesInView(false);
//         setIsAboutInView(false);
//         setIsSkillsInView(false);
//         setIsCertificateInView(false);
//         setIsContactInView(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <>
//       <NavbarComponent
//         servicesSectionRef={servicesSectionRef}
//         isServicesInView={isServicesInView}
//         aboutSectionRef={aboutSectionRef}
//         isAboutInView={isAboutInView}
//         skillsSectionRef={skillsSectionRef}
//         isSkillsInView={isSkillsInView}
//         certificateSectionRef={certificateSectionRef}
//         isCertificateInView={isCertificateInView}
//         contactSectionRef={contactSectionRef}
//         isContactInView={isContactInView}
//       />

//       <HomePageComponent />
//       <div ref={servicesSectionRef}>
//         <ServicesPageComponent />
//       </div>

//       <div ref={aboutSectionRef}>
//         <AboutPageComponent />
//       </div>

//       <div ref={skillsSectionRef}>
//         <SkillsPageComponent />
//       </div>

//       <div ref={certificateSectionRef}>
//         <CertificatePageComponent />
//       </div>

//       <div ref={contactSectionRef}>
//         <ContactPageComponent />
//       </div>

//       <div
//         className="hover-effect"
//         style={{ left: `${hoverPosition.x}px`, top: `${hoverPosition.y}px` }}
//       ></div>
//     </>
//   );
// };

// export default App;

import React, { useState, useEffect, useRef } from "react";

import NavbarComponent from "./Components/NavbarComponent/NavbarComponent";
import HomePageComponent from "./Components/HomePageComponent/HomePageComponent";
import ServicesPageComponent from "./Components/ServicesPageComponent/ServicesPageComponent";
import AboutPageComponent from "./Components/AboutPageComponent/AboutPageComponent";
import SkillsPageComponent from "./Components/SkillsPageComponent/SkillsPageComponent";
import CertificatePageComponent from "./Components/CertificatePageComponent/CertificatePageComponent";
import ContactPageComponent from "./Components/ContactPageComponent/ContactPageComponent";
import LoaderComponent from "./Components/LoaderComponent/LoaderComponent"; // Import the loader

import "../src/assets/style/CSS/App/App.css";
import "../src/assets/style/CSS/App/Theme.css";

const App = () => {
  const [activeSection, setActiveSection] = useState(null);
  const hoverEffectRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true); // State for loading
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch (e) {
      return "dark";
    }
  }); // 'dark' (default, current look) or 'light'
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  const homeSectionRef = useRef(null);
  const servicesSectionRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const skillsSectionRef = useRef(null);
  const certificateSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  useEffect(() => {
    if (isLoading) return;
    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = null;
    let x = 0;
    let y = 0;
    const handlePointerMove = (event) => {
      if (!hoverMedia.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const glow = hoverEffectRef.current;
        if (glow) {
          glow.style.left = `${x}px`;
          glow.style.top = `${y}px`;
        }
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;
    const sections = [
      ["home", homeSectionRef.current],
      ["services", servicesSectionRef.current],
      ["about", aboutSectionRef.current],
      ["skills", skillsSectionRef.current],
      ["certificate", certificateSectionRef.current],
      ["contact", contactSectionRef.current],
    ];
    let frame = null;
    let previousLayout = null;
    let previousActive = null;
    let resizePending = false;

    const update = () => {
      frame = null;
      const resized = resizePending;
      resizePending = false;
      let y = window.scrollY;
      const width = document.documentElement.clientWidth;
      const sectionHeight = parseFloat(
        getComputedStyle(homeSectionRef.current.firstElementChild).minHeight,
      );
      const positions = sections.map(([name, element]) => {
        const rect = element.getBoundingClientRect();
        return { name, top: rect.top + y, height: rect.height };
      });

      // Toolbar-only viewport changes leave section dimensions stable. On a
      // genuine layout resize, preserve the reader's location in the same section.
      if (resized && previousLayout &&
          (width !== previousLayout.width || sectionHeight !== previousLayout.sectionHeight)) {
        const { index, offset } = previousLayout;
        const section = positions[index];
        const target = Math.max(0, Math.min(
          section.top + Math.min(offset, Math.max(0, section.height - 1)),
          document.documentElement.scrollHeight - document.documentElement.clientHeight,
        ));
        if (Math.abs(target - y) > 1) {
          window.scrollTo({ top: target, behavior: "instant" });
          y = window.scrollY;
        }
      }

      let index = 0;
      let active = "home";
      for (let i = 0; i < positions.length; i += 1) {
        // Preserve the small gap when the reader is just above a section.
        if (positions[i].top <= y + 16) index = i;
        if (positions[i].top < y + window.innerHeight / 1.8) active = positions[i].name;
      }
      previousLayout = { width, sectionHeight, index, offset: y - positions[index].top };
      if (active !== previousActive) {
        previousActive = active;
        setActiveSection(active);
      }
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    const handleResize = () => {
      resizePending = true;
      schedule();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [isLoading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (e) {
      // storage unavailable (e.g. private mode) - theme just won't persist
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        "content",
        theme === "dark" ? "#0f1533" : "#f2f4fb",
      );
    }
  }, [theme]);

  if (isLoading) {
    return <LoaderComponent />;
  }

  return (
    <>
      <NavbarComponent
        homeSectionRef={homeSectionRef}
        servicesSectionRef={servicesSectionRef}
        isServicesInView={activeSection === "services"}
        aboutSectionRef={aboutSectionRef}
        isAboutInView={activeSection === "about"}
        skillsSectionRef={skillsSectionRef}
        isSkillsInView={activeSection === "skills"}
        certificateSectionRef={certificateSectionRef}
        isCertificateInView={activeSection === "certificate"}
        contactSectionRef={contactSectionRef}
        isContactInView={activeSection === "contact"}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div ref={homeSectionRef}>
        <HomePageComponent />
      </div>

      <div ref={servicesSectionRef}>
        <ServicesPageComponent />
      </div>

      <div ref={aboutSectionRef}>
        <AboutPageComponent />
      </div>

      <div ref={skillsSectionRef}>
        <SkillsPageComponent />
      </div>

      <div ref={certificateSectionRef}>
        <CertificatePageComponent />
      </div>

      <div ref={contactSectionRef}>
        <ContactPageComponent />
      </div>

      <div
        className="hover-effect"
        ref={hoverEffectRef}
        style={{ left: 0, top: 0 }}
      ></div>
    </>
  );
};

export default App;
