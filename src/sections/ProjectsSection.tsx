import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Meridian Workspace',
      category: 'Commercial Interior Design',
      year: '2025',
      image: '/images/project-1.jpg',
    },
    {
      title: 'Terra Forma',
      category: 'Luxury Furniture Design',
      year: '2025',
      image: '/images/project-2.jpg',
    },
    {
      title: 'Serene Living',
      category: 'Residential Interior Design',
      year: '2025',
      image: '/images/project-3.jpg',
    },
    {
      title: 'Línea Studio',
      category: 'Workspace Interior Design',
      year: '2025',
      image: '/images/project-4.jpg',
    },
  ];

  return (
    <section ref={ref} className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/projects-bg.jpg"
          alt="Projects Background"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/1920x1080/0A0A0A/B87333?text=Projects+Background';
          }}
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 py-24 lg:py-32">
        <div className="w-full px-6 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
              * Projects
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-3xl mx-auto leading-tight">
              Exploring Spaces That Speak for Themselves
            </h2>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              >
                <Link to="/projects" className="block img-frame group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/600x450/141414/B87333?text=${project.title.replace(/\s+/g, '+')}`;
                      }}
                    />
                  </div>
                  <div className="bg-[#0A0A0A] p-4 border border-[#B87333]/20">
                    <h3 className="text-xl font-medium text-[#B87333] mb-1">{project.title}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#B87333]/70">{project.category}</p>
                      <p className="text-sm text-[#B87333]/50">/ {project.year}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
