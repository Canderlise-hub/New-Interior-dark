import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { number: '2012', label: 'Year of establishment' },
    { number: '320+', label: 'Projects Completed' },
    { number: '200+', label: 'Satisfied Clients' },
  ];

  return (
    <section ref={ref} className="bg-[#141414] py-24 lg:py-32 relative overflow-hidden">
      {/* Copper accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
      
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
            * About us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-4xl mx-auto leading-tight">
            At Estancia, we shape timeless spaces where furniture, and interiors flow together in perfect harmony.
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8"
          >
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors"
            >
              <Sparkles size={16} />
              About us
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats Grid with Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
              className="img-frame"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-4">
                <img
                  src={`/images/about-${index + 1}.jpg`}
                  alt={stat.label}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/400x500/141414/B87333?text=${stat.label.replace(/\s+/g, '+')}`;
                  }}
                />
              </div>
              <div className="bg-[#0A0A0A] p-4 flex items-center justify-between border border-[#B87333]/20">
                <div>
                  <p className="text-3xl lg:text-4xl font-light text-[#B87333]">{stat.number}</p>
                  <p className="text-sm text-[#B87333]/70 mt-1">{stat.label}</p>
                </div>
                <Sparkles size={16} className="text-[#B87333]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
