import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, X, Sparkles } from 'lucide-react';

const Projects = () => {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const faqRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isGridInView = useInView(gridRef, { once: true, margin: '-100px' });
  const isFaqInView = useInView(faqRef, { once: true, margin: '-100px' });

  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const projects = [
    { title: 'Elara Boutique', category: 'Retail Interior Design', year: '2025', image: '/images/project-grid-1.jpg' },
    { title: 'Atrium Restaurant', category: 'Hospitality Interior Design', year: '2025', image: '/images/project-grid-2.jpg' },
    { title: 'Jumeirah Residence', category: 'Residential Interior Design', year: '2025', image: '/images/project-grid-3.jpg' },
    { title: 'Meridian Workspace', category: 'Commercial Interior Design', year: '2025', image: '/images/project-grid-4.jpg' },
    { title: 'Serene Living', category: 'Residential Interior Design', year: '2025', image: '/images/project-grid-5.jpg' },
    { title: 'Línea Studio', category: 'Workspace Interior Design', year: '2025', image: '/images/project-grid-6.jpg' },
    { title: 'Vértice House', category: 'Contemporary Residential', year: '2025', image: '/images/project-grid-7.jpg' },
    { title: 'Terra Forma', category: 'Luxury Furniture Design', year: '2025', image: '/images/project-grid-8.jpg' },
    { title: 'Casa Lúmina', category: 'Residential – Interior Design', year: '2025', image: '/images/project-grid-9.jpg' },
  ];

  const faqs = [
    {
      id: '1',
      question: 'How does Estancia approach a new project from start to finish?',
      answer: 'We begin with an in-depth consultation to understand your vision, lifestyle, and requirements. Our team then develops conceptual designs, followed by detailed planning, material selection, and finally, execution with meticulous attention to detail.',
    },
    {
      id: '2',
      question: 'Do you offer both residential and commercial design services?',
      answer: 'Yes, we specialize in both residential and commercial spaces. Our portfolio includes homes, offices, retail stores, restaurants, and hospitality projects.',
    },
    {
      id: '3',
      question: 'Can furniture be custom-designed to match my space?',
      answer: 'Absolutely. We offer bespoke furniture design services to create pieces that perfectly fit your space and reflect your personal style.',
    },
    {
      id: '4',
      question: 'How do you balance functionality with aesthetic design?',
      answer: 'We believe great design serves both purposes. Our approach ensures that every space is not only beautiful but also practical and comfortable for everyday use.',
    },
    {
      id: '5',
      question: 'What role do clients play in the design process?',
      answer: 'Clients are integral to our process. We collaborate closely at every stage, ensuring your feedback shapes the final outcome.',
    },
    {
      id: '6',
      question: 'Do you work with sustainable and eco-friendly materials?',
      answer: 'Yes, sustainability is a core value. We prioritize eco-conscious materials and practices without compromising on luxury or quality.',
    },
    {
      id: '7',
      question: 'How long does it usually take to complete a project?',
      answer: 'Project timelines vary based on scope and complexity. A typical residential project takes 3-6 months, while larger commercial projects may take 6-12 months.',
    },
    {
      id: '8',
      question: 'What makes Estancia different from other design studios?',
      answer: 'Our holistic approach combines interior design, architecture, and furniture design into a seamless experience. We focus on creating timeless spaces that reflect your unique identity.',
    },
  ];

  return (
    <main className="bg-[#0A0A0A]">
      {/* Hero Section */}
      <section ref={heroRef} className="bg-[#0A0A0A] pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#B87333]/10 via-transparent to-[#B87333]/5 pointer-events-none" />
        <div className="w-full px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
              * Projects
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#B87333] leading-[1.1] max-w-4xl mx-auto">
              A Curated Collection<br />of Our Works
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section ref={gridRef} className="bg-[#141414] pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12 pt-24 lg:pt-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isGridInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="img-frame group cursor-pointer"
              >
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
                  <h3 className="text-lg font-medium text-[#B87333] mb-1">{project.title}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#B87333]/70">{project.category}</p>
                    <p className="text-sm text-[#B87333]/50">/ {project.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="bg-[#0A0A0A] py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left - Header */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isFaqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
                * FAQ
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] leading-tight mb-6">
                Questions, Perfectly Designed Solutions
              </h2>
              <p className="text-base text-[#B87333]/70 mb-8">
                Need more details? Our team is ready to help.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors"
              >
                <Sparkles size={16} />
                Let's Talk
              </a>
            </motion.div>

            {/* Right - Accordion */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isFaqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-0"
            >
              {faqs.map((faq) => (
                <div key={faq.id} className="border-t border-[#B87333]/20">
                  <button
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="text-sm md:text-base text-[#B87333] pr-4">{faq.question}</span>
                    {openFaq === faq.id ? (
                      <X size={20} className="text-[#B87333] flex-shrink-0" />
                    ) : (
                      <Plus size={20} className="text-[#B87333] flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pb-4"
                    >
                      <p className="text-sm text-[#B87333]/70 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;
