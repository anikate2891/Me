import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import{ useState } from 'react'

import BlackSection from '../components/project/Contract.jsx'
import ProjectCard from '../components/project/ProjectCard.jsx'

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {

  const [activeProject, setActiveProject] = useState('');
  const [activeTitle, setActiveTitle] = useState('');
  const [showBar, setShowBar] = useState(false);

  const socialLinks = [
    { label: 'FB', to: 'https://www.facebook.com/ami.anikate.3' },
    { label: 'IG', to: 'https://www.instagram.com/its_ani_1922/' },
    { label: 'LI', to: 'www.linkedin.com/in/anikatekanoo' },
  ];

  // 🔥 GSAP animation (unchanged)
  useGSAP(() => {
    gsap.from('.hero', {
      height: '100px',
      stagger: { amount: 0.2 },
      scrollTrigger: {
        trigger: '.heroParent',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    });
  });

  // 🔥 Hacker text logic
  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const intervalRef = useRef(null);
  const iterationRef = useRef(0);

  const handleHover = () => {
    const el = document.querySelector('.tagline');
    const originalText = "Built with Intent, Not just Code.";

    clearInterval(intervalRef.current); // fix multiple interval bug
    iterationRef.current = 0;

    intervalRef.current = setInterval(() => {
      let str = originalText
        .split('')
        .map((char, idx) => {
          if (idx < iterationRef.current) return char;
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join('');

      el.innerText = str;

      if (iterationRef.current >= originalText.length) {
        clearInterval(intervalRef.current);
      }

      iterationRef.current += 0.3;
    }, 30);
  };

  const handleLeave = () => {
    clearInterval(intervalRef.current);
    iterationRef.current = 0;

    const el = document.querySelector('.tagline');
    el.innerText = "";
  };

 const projects = [
  {
    name: "AI Battle Arena",
    type: "AI / Web App",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    slug: "/project-1"
  },
  {
    name: "NexChat",
    type: "AI Chat App",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a",
    slug: "/project-2"
  },
  {
    name: "SBI Banking System",
    type: "Full Stack",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3",
    slug: "/project-3"
  },
  {
    name: "Stitch",
    type: "E-Commerce",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    slug: "/project-4"
  },
  {
    name: "Animated Website",
    type: "Three.js / Frontend",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    slug: "/project-5"
  },
  {
    name: "Mega Project",
    type: "Interactive Experience",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769",
    slug: "/project-6"
  }
];

  return (
    <>
   <div className={`sticky top-0 bg-white left-0 w-full h-15 text-center py-4 text-black border-2 border-black z-50 pointer-events-none flex justify-between items-center px-4 transition-all duration-300
  ${showBar ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}
`}>
        <h1 className='text-4xl font-semibold uppercase font-[font2]'>{activeTitle} </h1>
        <h1 className='text-4xl font-semibold uppercase font-[font2]'>{activeProject}</h1>
    </div>

      <div className='px-4 pt-4 pb-0 w-screen'>
    
      {/* Heading */}
      <div className='pt-[30vh]'>
        <h1 className='text-[13vw] font-bold font-[font1] uppercase text-black'>
          Projects
        </h1>
      </div>

      {/* Projects */}
      <div className='-mt-18 mb-4 heroParent w-full'>
        {projects.map((elem, index) => (
          <div key={index} className='hero w-full h-120 mb-2 gap-4 overflow-hidden '>
          <ProjectCard 
              image={elem.image}
              name={elem.name}
              type={elem.type}
              slug={elem.slug}
              setActiveProject={setActiveProject}
              setActiveTitle={setActiveTitle}
              setShowBar={setShowBar} />
          </div>
        ))}
      </div>

      {/* Black Section */}
      <BlackSection 
        socialLinks={socialLinks} 
        handleHover={handleHover} 
        handleLeave={handleLeave} 
      />
    </div>
    </>
  )
    
};

export default Projects;