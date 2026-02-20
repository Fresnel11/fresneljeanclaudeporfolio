import React from 'react';
import {
  SiHtml5, SiCss3, SiJavascript, SiNodedotjs,
  SiReact, SiGit, SiGithub, SiTailwindcss,
  SiNextdotjs, SiGitlab, SiDjango, SiPython
} from 'react-icons/si';
import { FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const skills = [
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', icon: SiCss3, color: '#1572B6' },
  { name: 'Javascript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'Github', icon: SiGithub, color: '#FFFFFF' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Gitlab', icon: SiGitlab, color: '#FC6D26' },
  { name: 'Django', icon: SiDjango, color: '#339933' }, 
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'VOIP', icon: FaPhoneAlt, color: '#00AFF0' },
];

const Skills: React.FC = () => {
  // Duplicate skills for seamless loop
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="py-8 sm:py-12 md:py-20 bg-background/50 border-y border-border/20 overflow-hidden">
      <div className="container mx-auto px-6 relative">
        {/* Gradient overlays for smooth fading at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden group">
          <motion.div
            className="flex gap-12 md:gap-24 items-center whitespace-nowrap py-4"
            animate={{
              x: [0, "-50%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45, // Much slower as requested
                ease: "linear",
              },
            }}
          >
            {duplicatedSkills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center gap-3 opacity-80 hover:opacity-100  transition-all duration-300 cursor-pointer group/item"
              >
                <skill.icon
                  className="text-3xl md:text-4xl transition-transform duration-300 group-hover/item:scale-110"
                  style={{ color: skill.color }}
                />
                <span className="text-2xl md:text-3xl font-bold tracking-tight text-white/70 group-hover/item:text-white  transition-colors uppercase">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
