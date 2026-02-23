import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-[#0A0A0A] relative overflow-hidden">
      {/* Copper gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#B87333]/10 via-transparent to-[#B87333]/5 pointer-events-none" />
      
      <div className="w-full min-h-screen flex flex-col lg:flex-row">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center px-6 lg:px-12 pt-24 lg:pt-0 pb-12 lg:pb-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#B87333] leading-[1.1] mb-8">
              Where bold<br />
              interiors<br />
              meet quiet<br />
              luxury.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors"
            >
              <Sparkles size={16} />
              Explore Expertise
            </Link>
          </motion.div>

          {/* View Projects Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-auto lg:mt-16"
          >
            <Link to="/projects" className="block img-frame max-w-xs hover-lift">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/hero-project.jpg"
                  alt="View Projects"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/141414/B87333?text=Projects';
                  }}
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-[#B87333] text-sm font-medium flex items-center gap-2">
                    <Sparkles size={14} />
                    View Projects
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute inset-0"
          >
            <img
              src="/images/hero-main.jpg"
              alt="Luxury Interior"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://placehold.co/800x1000/141414/B87333?text=Luxury+Interior';
              }}
            />
            {/* Quote Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-[#B87333]/90 text-sm md:text-base max-w-md leading-relaxed"
              >
                "We blend interior design, architecture, and furniture into seamless harmony. Each detail is shaped to inspire the way you live."
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-12 lg:translate-x-0"
      >
        <div className="w-6 h-10 border-2 border-[#B87333]/30 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-[#B87333]/50 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
