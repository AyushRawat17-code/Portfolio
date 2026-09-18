import React from "react";
import { useTheme } from "../context/useTheme";
import AnimatedBackground from "../components/AnimatedBackground";
import { MagneticButton } from "../components/buttons";
import Contact from "./contact";
import CustomCursor from "../components/customCursor";
import { FaGraduationCap, FaJava, FaDatabase } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiLinux,
} from "react-icons/si";

const skills = [
  { name: "C++", icon: <SiCplusplus /> },
  { name: "C", icon: <SiC /> },
  { name: "Java", icon: <FaJava /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Python", icon: <SiPython /> },
  { name: "SQL", icon: <FaDatabase /> },
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss3 /> },
  { name: "React.js", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "Hibernate", icon: <SiHibernate /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "Linux", icon: <SiLinux /> },
];

const education = [
  {
    school: "JIMS Engineering Management Technical Campus (JEMTEC), Greater Noida",
    years: "2023 - 2026",
    degree: "Bachelor of Computer Applications (BCA)",
    description:
      "Completed with a CGPA of 8.1/10, with hands-on work in full-stack development, Java backend systems, databases and AI-integrated applications.",
    icon: <FaGraduationCap className="w-6 h-6" />,
  },
];

const About: React.FC = () => {
  const { darkMode } = useTheme();

  return (
    <>
      {/* Fixed Background */}
      <div className="pointer-events-none fixed inset-0 z-[-10]">
        <AnimatedBackground darkMode={darkMode} />
      </div>

      <CustomCursor />

      {/* Main Content */}
      <div className="content-layer">
        {/* About and Skills Section */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center px-4 md:px-6 pt-32 md:pt-24 lg:pt-32 pb-16 md:pb-24 relative">
          <div className="max-w-4xl w-full animate-fade-in">
            <h2 className="bg-custom-gradient bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-center font-roboto dark:bg-custom-gradient-dark">
              Who am I?
            </h2>
            <div className={'max-w-3xl mx-auto  dark:text-white text-black'}>
              <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-6 md:mb-8 text-center px-4">
                I'm Ayush Singh Rawat, a full-stack developer who enjoys turning ideas into fast, reliable products. I work with React.js, Node.js and Express on the web, and Java with Spring Boot and Hibernate for backend services. Most recently I built an AI-powered mock interview platform using GPT-4o-mini.
              </p>
              <p className="text-base md:text-lg lg:text-xl leading-relaxed text-center mb-8 md:mb-12 px-4">
                I recently completed my BCA at JEMTEC Greater Noida with a CGPA of 8.1/10. I keep sharpening my skills in backend engineering, databases and performance optimization, and I'm always looking for new problems to solve.
              </p>
            </div>

            <h2 className="bg-custom-gradient bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center font-roboto dark:bg-custom-gradient-dark">
              Skills & Technologies
            </h2>
           <div className="flex flex-wrap justify-center gap-4 md:gap-6 pb-8 md:pb-12 max-w-4xl mx-auto relative">
  {skills.map((skill) => (
    <div
      key={skill.name}
      title={skill.name}
      className={`relative group flex flex-col items-center justify-center p-3 md:p-4 rounded-full
        ${darkMode ? "bg-[#333333] text-white" : "bg-gray-200 text-[#333333]"}
        hover:scale-110 transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg`}
    >
      <span className="text-xl md:text-2xl">{skill.icon}</span>
      
    </div>
  ))}
</div>
          </div>
        </section>

        {/* Education Section */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center px-4 md:px-6 py-16 md:py-24 relative">
          <div className="max-w-4xl w-full">
            <h2 className="bg-custom-gradient bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center font-roboto dark:bg-custom-gradient-dark">
              Education Journey
            </h2>

            {/* Mobile Timeline */}
            <div className="md:hidden space-y-8">
              {education.map((item) => (
                <div
                  key={item.school}
                  className={`p-6 rounded-xl shadow-lg ${
                    darkMode ? "bg-[#333333] text-white" : "bg-white text-[#333333]"
                  }`}
                >
                  <div className="flex items-center mb-4">
                    <span className="mr-3">{item.icon}</span>
                    <h3 className="font-bold text-lg">{item.school}</h3>
                  </div>
                  <p className="text-sm opacity-80 mb-2">{item.years}</p>
                  <p className="text-base">{item.degree}</p>
                  <p className="text-sm mt-2 opacity-90">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Desktop Timeline */}
            <div className="hidden md:block relative py-12">
              {/* Timeline line */}
              <div
                className="absolute w-1 bg-gradient-to-b from-gray-400 via-gray-400 to-gray-400 
                  dark:from-gray-600 dark:via-gray-600 dark:to-gray-600 
                  h-full left-1/2 -translate-x-1/2 z-0"
              ></div>

              {education.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isLast = idx === education.length - 1;
                return (
                  <div
                    key={item.school}
                    className={`flex w-full items-center relative z-10 ${
                      isLeft ? "justify-start" : "justify-end"
                    } ${isLast ? "" : "mb-16"}`}
                  >
                    <div
                      className={`absolute left-1/2 transform -translate-x-1/2 rounded-full p-4 shadow-lg z-20 ${
                        darkMode ? "bg-[#333333] text-white" : "bg-white text-[#333333]"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className={`w-1/2 ${isLeft ? "pr-8" : "pl-8"}`}>
                      <div
                        className={`p-6 rounded-xl shadow-lg ${
                          darkMode ? "bg-[#333333] text-white" : "bg-white text-[#333333]"
                        }`}
                      >
                        <h3 className="font-bold text-xl mb-2">{item.school}</h3>
                        <p className="text-sm opacity-80 mb-3">{item.years}</p>
                        <p className="text-lg mb-2">{item.degree}</p>
                        <p className="text-sm opacity-90">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <div className="relative pb-20 md:pb-0">
          <Contact />
        </div>
      </div>
    </>
  );
};

export default About;
