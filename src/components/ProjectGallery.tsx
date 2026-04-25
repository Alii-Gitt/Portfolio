import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Space Shooter',
    description: 'An action-packed 2D space shooter game featuring intense arcade-style mechanics.',
    tech: ['C++', 'SFML'],
    github: '#',
    demo: '#',
    image: '/projects/space-shooter.png'
  },
  {
    title: 'FISTA',
    description: 'A fully-featured social media application built with a robust Object-Oriented architecture.',
    tech: ['C++', 'OOP', 'SFML'],
    github: '#',
    demo: '#',
    image: '/projects/fista.png'
  },
  {
    title: 'Lal Gari',
    description: 'A retro top-down car obstacle avoidance game built purely at the hardware level.',
    tech: ['Assembly', 'x86 architecture'],
    github: '#',
    demo: '#',
    image: '/projects/lal-gari.png'
  }
];

const ProjectGallery = () => {
  return (
    <section className="snap-start min-h-screen py-24 px-6 relative w-full flex flex-col items-center justify-center z-10">
      <div className="max-w-6xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Project Protocol</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-primary mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-8 flex flex-col h-full relative overflow-hidden group border border-surfaceBorder hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] group-hover:bg-primary/20 transition-colors duration-300 pointer-events-none"></div>
              
              {/* Project Image Thumbnail */}
              <div className="w-full h-40 mb-6 rounded-xl overflow-hidden border border-white/5 relative z-10 bg-black/40">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 z-10">{project.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow z-10 leading-relaxed font-light text-sm">
                {project.description}
              </p>
              
              <div className="mb-6 z-10 flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-mono px-2.5 py-1 rounded bg-white/5 text-primary border border-primary/20">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 z-10 mt-auto pt-4 border-t border-white/5">
                <a href={project.github} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">
                  GitHub
                </a>
                <a href={project.demo} className="flex items-center gap-2 text-sm text-primary hover:text-blue-300 transition-colors ml-auto cursor-pointer">
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
