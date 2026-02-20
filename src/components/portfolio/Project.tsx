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
      title: t.battleship.title,
      tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
      description: t.battleship.description,
      githubUrl: '#',
      projectUrl: '#',
      previewType: 'terminal',
      previewContent: `Hit!
Enter a location to strike i.e., 'A2' from A-J and 0
-9 F2
Miss!
Enter a location to strike i.e., 'A2' from A-J and 0
-9 F1
Miss!
Enter a location to strike i.e., 'A2' from A-J and 0
-9 E3
Hit!
Enter a location to strike i.e., 'A2' from A-J and 0
-9 D3
Hit!
You sunk a Cruiser. There are 4 ships left!`
    },
    {
      title: t.movieApi.title,
      tags: ['HTML', 'CSS', 'Javascript', 'API', 'Version control'],
      description: t.movieApi.description,
      githubUrl: '#',
      projectUrl: '#',
      previewType: 'image',
      previewImage: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?w=800&auto=format&fit=crop&q=60'
    },
    {
      title: t.calculator.title,
      tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
      description: t.calculator.description,
      githubUrl: '#',
      projectUrl: '#',
      previewType: 'code',
      previewContent: `console.log('The result is ' + (a * b));
} else if (prompt === '/') {
  console.log('The result is ' + (a / b));
}

// trying to get the operation from user
if (prompt === '+' || prompt === '-' || prompt === '*' || prompt === '/') {
  twoInput();
  calculateNum(num1, num2);
} else {`
    },
    {
      title: t.saasLanding.title,
      tags: ['HTML', 'CSS'],
      description: t.saasLanding.description,
      githubUrl: '#',
      projectUrl: '#',
      previewType: 'image',
      previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60'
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
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white">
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
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {project.tags.map(tag => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-secondary/50 text-white/60 hover:text-white transition-colors rounded-full px-3 sm:px-4 py-1 text-xs sm:text-sm font-medium border-none"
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
                  <Button size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold bg-primary hover:bg-primary/90 text-white transition-transform hover:scale-105">
                    {t.viewGithub}
                  </Button>
                  <Button variant="ghost" size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold text-white hover:bg-white/5 transition-colors group">
                    {t.viewProject} <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </Button>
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
                      <div className="bg-[#0b1120] p-4 sm:p-8 min-h-[200px] sm:min-h-[300px] font-mono text-xs sm:text-sm leading-relaxed">
                        <div className="flex gap-1.5 mb-4 sm:mb-6">
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500/20"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500/20"></div>
                          <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500/20"></div>
                        </div>
                        <pre className="text-white/80 whitespace-pre-wrap selection:bg-primary/30">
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


