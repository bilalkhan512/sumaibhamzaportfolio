import React from "react";
import "./index.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import HomeBanner from "./components/HomeBanner";
import ProjectCard from "./components/ProjectCard";
import AboutMe from "./components/AboutMe";
import SkillCard from "./components/SkillCard";
import ContactForm from "./components/ContactForm";
import AnimatedCursor from "react-animated-cursor";
import Experience from "./components/Experience";


const projects = [
  {
    id: "project-1",
    className: "odd",
    title: "CryptoList",
    desc: " Unlock the power of precision trading with our Crypto App – your ultimate companion in the fast-paced world of cryptocurrency. Experience lightning-fast access to all your trades, armed with a robust Trade Tracker and Crypto Profit Calculator.",
    link: " https://github.com/SumaibH/Cryptolist-Trade-Tracker/",
    projectImg: "/LLA ADMIN APP-1.png", 
  },
  {
    id: "project-2",
    title: " AppsBlocker - Data & Net Guard",
    desc: " Take back control of your time and digital habits with AppsBlocker – a smart tool to eliminate distractions, enhance focus, and boost productivity. Whether you're working, studying, or simply looking to reduce screen time, AppsBlocker is your go-to solution for managing apps and websites.",
    link: "http://github.com/ZubairShafi-dev/LanguageLearner",
    projectImg: "/LLA-1.png", 
  },
  
];

function App() {
  return (
    <>
      <AnimatedCursor
        color="#fff"
        innerSize={8}
        outerSize={50}
        innerScale={1}
        outerScale={2.2}
        outerAlpha={0}
        outerStyle={{ background: "#ffffff", mixBlendMode: "exclusion" }}
        innerStyle={{ backgroundColor: "#F94892" }}
      />
      <div>
        <Navbar />
        <HomeBanner id="home" />

        {/* Mapping through projects array */}
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            id={project.id}
            className={project.className}
            projectTitle={project.title}
            projectDesc={project.desc}
            projectLink={project.link}
            deployedProjectLink={project.deployedLink}
            projectImg={project.projectImg}
          />
        ))}

        <AboutMe id="about" />
        <SkillCard id="skills" />
        <Experience />
        <ContactForm id="contact" />
        <Footer />
      </div>
    </>
  );
}

export default App;
