import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-[#0A0A0A] py-24 lg:py-32 relative overflow-hidden">
      {/* Copper accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
      
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
              * Why Choose us
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-md leading-tight">
              Why Estancia Stands Apart
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 lg:mt-0"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-[#B87333] text-[#B87333] px-6 py-3 text-sm font-medium hover:bg-[#B87333] hover:text-white transition-colors"
            >
              <Sparkles size={16} />
              See our Projects
            </Link>
          </motion.div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Large Card - Tailored Design Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-2 lg:col-span-1 lg:row-span-2"
          >
            <div className="relative h-full min-h-[400px] lg:min-h-full overflow-hidden group">
              <img
                src="/images/why-1.jpg"
                alt="Tailored Design Solutions"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x800/141414/B87333?text=Tailored+Design';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Animated Circles */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                  <div className="absolute inset-0 border border-dashed border-[#B87333]/30 rounded-full animate-rotate-slow" />
                  <div className="absolute inset-4 border border-dashed border-[#B87333]/20 rounded-full animate-rotate-reverse" />
                  <div className="absolute inset-8 border border-dashed border-[#B87333]/10 rounded-full animate-rotate" />
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-center">
                <div className="w-12 h-12 bg-[#B87333] flex items-center justify-center mx-auto mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6 text-[#0A0A0A]"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h3 className="text-xl lg:text-2xl font-medium text-[#B87333] mb-2">
                  Tailored Design Solutions
                </h3>
                <p className="text-sm text-[#B87333]/70">
                  Every project is customized to reflect your unique lifestyle and vision.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Proven Expertise Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#141414] p-6 border border-[#B87333]/20"
          >
            <h3 className="text-lg font-medium text-[#B87333] mb-2">Proven Expertise</h3>
            <p className="text-sm text-[#B87333]/70 mb-6">A portfolio of diverse projects</p>
            
            {/* Project Thumbnails */}
            <div className="flex -space-x-3 mb-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-16 h-16 rounded-full border-2 border-[#0A0A0A] overflow-hidden bg-[#141414] transform"
                  style={{ transform: `rotate(${-8 + i * 5}deg)` }}
                >
                  <img
                    src={`/images/mini-project-${i}.jpg`}
                    alt={`Project ${i}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/64x64/141414/B87333?text=${i}`;
                    }}
                  />
                </div>
              ))}
            </div>
            
            {/* Star Rating */}
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} className="fill-[#B87333] text-[#B87333]" />
              ))}
            </div>
          </motion.div>

          {/* Client-Centered Approach Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-[#141414] p-6 flex flex-col justify-between border border-[#B87333]/20"
          >
            <div>
              <h3 className="text-lg font-medium text-[#B87333] mb-2">Client-Centered Approach</h3>
              <p className="text-sm text-[#B87333]/70">
                Your ideas and feedback guide us at every stage of the process.
              </p>
            </div>
          </motion.div>

          {/* Founder Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="md:col-span-2 lg:col-span-1 relative overflow-hidden"
          >
            <div className="relative h-full min-h-[300px]">
              <img
                src="/images/founder.jpg"
                alt="Natalia James"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/141414/B87333?text=Founder';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[#B87333]/90 text-sm lg:text-base mb-4 leading-relaxed">
                  "We incorporate eco-conscious methods without compromising luxury"
                </p>
                <p className="text-[#B87333] font-medium">Natalia James</p>
                <p className="text-[#B87333]/60 text-sm">Founder of Estancia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
