import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

const ExpertiseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeItem, setActiveItem] = useState<string>('01');

  const expertiseItems: ExpertiseItem[] = [
    {
      id: '01',
      number: '/ 01',
      title: 'Interior Architecture',
      description: 'Designing structural layouts and flow with precision, ensuring every space is both functional and visually captivating.',
      features: [
        'Conceptualizing floor plans',
        'Designing structural elements',
        'Integrating architectural features',
        'Coordinating with builders',
        'Ensuring designs comply',
      ],
      image: '/images/expertise-1.jpg',
    },
    {
      id: '02',
      number: '/ 02',
      title: 'Furniture Design',
      description: 'Creating bespoke furniture pieces that blend form and function, tailored to your unique space and style.',
      features: [
        'Custom furniture design',
        'Material selection',
        'Ergonomics optimization',
        'Prototype development',
        'Quality craftsmanship',
      ],
      image: '/images/expertise-2.jpg',
    },
    {
      id: '03',
      number: '/ 03',
      title: 'Space Planning',
      description: 'Optimizing spatial layouts to maximize functionality while maintaining aesthetic harmony throughout.',
      features: [
        'Flow analysis',
        'Zoning strategies',
        'Traffic pattern optimization',
        'Furniture placement',
        'Spatial efficiency',
      ],
      image: '/images/expertise-3.jpg',
    },
    {
      id: '04',
      number: '/ 04',
      title: 'Material & Finish Selection',
      description: 'Curating the perfect palette of materials and finishes that bring your vision to life.',
      features: [
        'Surface material selection',
        'Color palette curation',
        'Texture coordination',
        'Durability assessment',
        'Sustainable options',
      ],
      image: '/images/expertise-4.jpg',
    },
    {
      id: '05',
      number: '/ 05',
      title: 'Lighting Design',
      description: 'Crafting layered lighting schemes that enhance ambiance and highlight architectural features.',
      features: [
        'Ambient lighting design',
        'Task lighting planning',
        'Accent lighting',
        'Natural light optimization',
        'Smart lighting integration',
      ],
      image: '/images/expertise-5.jpg',
    },
    {
      id: '06',
      number: '/ 06',
      title: 'Sustainable Design Solutions',
      description: 'Implementing eco-conscious design practices without compromising on luxury or aesthetics.',
      features: [
        'Eco-friendly materials',
        'Energy efficiency',
        'Waste reduction',
        'Indoor air quality',
        'Long-term sustainability',
      ],
      image: '/images/expertise-6.jpg',
    },
  ];

  const activeExpertise = expertiseItems.find((item) => item.id === activeItem);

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
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
              * Our Expertise
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-xl leading-tight">
              Mastering the Art of Space, From Vision to Reality
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 lg:mt-0"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors"
            >
              <Sparkles size={16} />
              Contact us
            </Link>
          </motion.div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="img-frame"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={activeExpertise?.image}
                alt={activeExpertise?.title}
                className="w-full h-full object-cover transition-all duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/500x625/141414/B87333?text=${activeExpertise?.title.replace(/\s+/g, '+')}`;
                }}
              />
            </div>
          </motion.div>

          {/* Right - Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {activeExpertise && (
              <div className="mb-8 img-frame p-4">
                <div className="relative aspect-video overflow-hidden mb-4">
                  <img
                    src={activeExpertise.image}
                    alt={activeExpertise.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/400x225/141414/B87333?text=${activeExpertise.title.replace(/\s+/g, '+')}`;
                    }}
                  />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-sm text-[#B87333]/50">{activeExpertise.number}</span>
                  <div>
                    <h3 className="text-xl font-medium text-[#B87333] mb-2">{activeExpertise.title}</h3>
                    <p className="text-sm text-[#B87333]/70 mb-4">{activeExpertise.description}</p>
                    <ul className="space-y-2">
                      {activeExpertise.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-[#B87333]/80">
                          <span className="text-[#B87333]">*</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Accordion Items */}
            <div className="space-y-0">
              {expertiseItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveItem(item.id)}
                  className={`w-full flex items-center justify-between py-4 border-t border-[#B87333]/20 transition-colors ${
                    activeItem === item.id ? 'text-[#B87333]' : 'text-[#B87333]/60 hover:text-[#B87333]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm">{item.number}</span>
                    <span className="text-lg font-medium">{item.title}</span>
                  </div>
                  {activeItem === item.id ? (
                    <X size={20} className="text-[#B87333]" />
                  ) : (
                    <Plus size={20} />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
