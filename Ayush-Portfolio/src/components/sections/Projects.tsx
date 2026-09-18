import React from 'react';
import { useTheme } from "../../context/useTheme";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Github } from "lucide-react";
import { MagneticButton } from "../buttons";
import useTilt from '../../hooks/useTilt';
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubLink?: string;
}

const projects: Project[] = [
  {
    id: 'p1',
    title: 'InterviewIQ - AI Mock Interview Platform',
    description: 'A production-deployed AI interview platform with resume parsing, adaptive questions, voice interaction and analytics. GPT-4o-mini evaluates confidence, communication and correctness in under 10 seconds.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'GPT-4o-mini', 'Firebase', 'JWT'],
    githubLink: 'https://github.com/AyushRawat17-code/3.interviewIQ'
  },
  {
    id: 'p2',
    title: 'Scalable REST API & Microservices Platform',
    description: 'Modular RESTful APIs with a service-oriented backend design, covering CRUD operations, request validation, exception handling and persistence with Hibernate and MySQL.',
    tags: ['Java', 'Spring Boot', 'Hibernate', 'MySQL']
  },
  {
    id: 'p3',
    title: 'Performance Optimization & Caching System',
    description: 'An in-memory caching module that cuts redundant database operations, with optimized SQL queries and multithreaded parallel processing of independent tasks.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'Multithreading']
  },
  {
    id: 'p4',
    title: 'Drum Kit',
    description: 'An interactive drum kit with 9 sound effects triggered by keyboard and mouse, with real-time audio playback, CSS animations and a responsive layout.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubLink: 'https://github.com/AyushRawat17-code/Drum_kit'
  }
];

const ProjectCard = ({ project, darkMode }: { project: Project; darkMode: boolean }) => {
  const cardRef = React.useRef<HTMLDivElement>(null);
  useTilt(cardRef);

  return (
    <Card
      ref={cardRef}
      style={{ minHeight: '250px', width: '1000px' }}
      className={cn(`
        group transition-all duration-300 transform-gpu hover:scale-[1.02] hover:z-10 
        flex flex-col relative transform-style-3d h-full
        ${darkMode
        ? 'bg-[#1e1e1e] border-[#434343] hover:shadow-[0_20px_30px_rgba(0,0,0,0.3)] hover:border-slate-300'
        : 'bg-white border-[gray] hover:shadow-[0_20px_30px_rgba(0,0,0,0.1)] hover:border-slate-950'}
      `)}
    >
      <CardHeader className="p-4 transition-transform duration-300 group-hover:translate-z-[30px] group-hover:-translate-y-[2px]">
        <CardTitle className={cn(
          'text-xl transition-transform duration-300 group-hover:translate-z-[40px] group-hover:-translate-y-[3px]',
          darkMode ? 'text-gray-300' : 'text-gray-900'
        )}>
          {project.title}
        </CardTitle>
      </CardHeader>

      <CardContent className={cn(
        'p-4 pt-0 flex-grow flex flex-col justify-between',
        darkMode ? 'text-gray-300' : 'text-gray-700'
      )}>
        <p>{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'px-2 py-1 text-xs rounded-full transition-all duration-300 hover:scale-110',
                darkMode ? 'bg-[#181818] text-gray-200' : 'bg-gray-100 text-gray-800'
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 mt-auto flex justify-center">
        {project.githubLink && (
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center gap-1 transition-all duration-300 hover:scale-110',
            darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'
          )}
        >
          <Github size={18} />
          <span>View Code</span>
        </a>
        )}
      </CardFooter>
    </Card>
  );
};

const Projects: React.FC = () => {
  const { darkMode } = useTheme();

  return (
    <section id="projects" className="py-4 md:py-8 overflow-visible p-5">
      <div className="main-container overflow-visible">
        <div className="text-center animate-fade-in">
          <h1 className="bg-custom-gradient bg-clip-text text-transparent text-4xl md:text-5xl font-bold font-roboto pb-2 mt-0 mb-4 md:mt-0 md:mb-6">
            My Work
          </h1>
        </div>

        <div className="relative max-w-[90%] mx-auto px-4 md:px-8 mb-6 md:mb-10 py-8 md:py-12">
          <p className= {` text-sm text-muted-foreground text-center mb-2 ${darkMode?"text-white":"text-black"}`}>
            ← Swipe to explore projects →
          </p>

          <div className="overflow-visible" style={{ overflow: 'visible' }}>
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-[100%]"
              style={{ overflow: 'visible' }}
            >
              <div style={{ overflow: 'visible', margin: '0 -6rem', padding: '3rem 6rem' }}>
                <CarouselContent 
                  className="-mx-4 md:-mx-4 px-2 md:px-8 "
                  style={{ overflow: 'visible', display: 'flex' }}
                >
                  {projects.map((project) => (
                    <CarouselItem
                      key={project.id}
                      className="basis-[90%] sm:basis-[70%] md:basis-[60%] lg:basis-[33.33%] h-full"
                      style={{ overflow: 'visible', padding: '3rem 3rem' }}
                    >
                      <div className="h-full flex items-stretch" style={{ overflow: 'visible' }}>
                        <ProjectCard project={project} darkMode={darkMode} />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>
            </Carousel>
          </div>
        </div>

        <div className="flex justify-center mt-2 mb-4 md:mt-4 md:mb-10">
          <MagneticButton
            text="More Projects"
            onClick={() => window.open('https://github.com/AyushRawat17-code', '_blank')}
            className="px-6 md:px-8 w-full sm:w-auto max-w-xs"
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;