import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../locales/translations';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  tags: string[];
  description: string;
  githubUrl: string;
  projectUrl: string;
  previewType: 'terminal' | 'image' | 'code';
  previewContent?: string;
  previewImage?: string;
}

const Projects: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].projects;

  const projects: Project[] = [
    {
      title: t.eLocation.title,
      tags: ['React', 'Tailwind CSS', 'Vite', 'Frontend'],
      description: t.eLocation.description,
      githubUrl: 'https://github.com/Fresnel11',
      projectUrl: 'https://e-location-nu.vercel.app/',
      previewType: 'image',
      previewImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=60'
    },
    {
      title: t.otakuPlay.title,
      tags: ['React', 'Framer Motion', 'Tailwind CSS', 'UI/UX'],
      description: t.otakuPlay.description,
      githubUrl: 'https://github.com/Fresnel11',
      projectUrl: 'https://otaku-play-studio.vercel.app/',
      previewType: 'image',
      previewImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=60'
    },
    {
      title: t.artisanConnect.title,
      tags: ['React', 'Collaboration', 'Tailwind CSS', 'Teamwork'],
      description: t.artisanConnect.description,
      githubUrl: 'https://github.com/Fresnel11',
      projectUrl: 'https://artisanconnect-ten.vercel.app/',
      previewType: 'image',
      previewImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=60'
    }
  ];

  return (
    <section id="projects" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
            {t.title}
          </h2>
          <div className="flex justify-center">
            <div className="w-[1px] h-12 sm:h-20 bg-primary/40"></div>
          </div>
        </motion.div>

        <div className="space-y-24 sm:space-y-32 md:space-y-48">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 sm:gap-16 md:gap-32 items-center`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            >
              {/* Project Info */}
              <div className="flex-1 space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {project.tags.map(tag => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-secondary/50 text-foreground/60 hover:text-foreground transition-colors rounded-full px-3 sm:px-4 py-1 text-xs sm:text-sm font-medium border-none"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-secondary-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
                  {/* Github buttons commented out by user request */}
                  {/* 
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold bg-primary hover:bg-primary/90 text-white transition-transform hover:scale-105">
                      {t.viewGithub}
                    </Button>
                  </a> 
                  */}
                  <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold text-white hover:bg-white/5 transition-colors group">
                      {t.viewProject} <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                    </Button>
                  </a>
                </div>
              </div>

              {/* Project Preview */}
              <div className="flex-1 w-full max-w-2xl">
                <div className="relative group perspective-1000">
                  <div className={`
                    relative rounded-none border border-border/40 overflow-hidden shadow-2xl transition-all duration-700
                    ${index % 2 === 0 ? 'md:group-hover:rotate-1' : 'md:group-hover:-rotate-1'} md:group-hover:scale-105
                  `}>
                    {project.previewType === 'terminal' || project.previewType === 'code' ? (
                      <div className="bg-muted p-4 sm:p-8 min-h-[200px] sm:min-h-[300px] font-mono text-xs sm:text-sm leading-relaxed">
                        <div className="flex gap-1.5 mb-4 sm:mb-6">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500/20"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500/20"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500/20"></div>
                        </div>
                        <pre className="text-foreground/80 whitespace-pre-wrap selection:bg-primary/30">
                          {project.previewContent}
                        </pre>
                      </div>
                    ) : (
                      <div className="aspect-video relative overflow-hidden bg-secondary">
                        <img
                          src={project.previewImage}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:bg-transparent transition-all duration-500"></div>
                      </div>
                    )}
                    {/* Corner decorative element */}
                    <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 -translate-y-1/2 translate-x-1/2 rotate-45 group-hover:scale-150 transition-transform duration-500"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


