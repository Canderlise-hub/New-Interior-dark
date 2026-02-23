import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const testimonials = [
    {
      quote: "Every corner of our home feels intentional, elegant, and alive. Estancia brought our vision into reality with a level of detail we didn't think was possible.",
      name: 'Sofia Martínez',
      role: 'Homeowner',
      image: '/images/testimonial-1.jpg',
    },
    {
      quote: "From concept to completion, the team understood our needs perfectly. The result is a space that feels both luxurious and deeply personal.",
      name: 'Daniel Ruiz',
      role: 'Real Estate Developer',
      image: '/images/testimonial-2.jpg',
    },
    {
      quote: "They blended architecture, furniture, and interior design into a seamless masterpiece. It's more than a home—it's an experience.",
      name: 'Isabella Vega',
      role: 'Art Director',
      image: '/images/testimonial-3.jpg',
    },
    {
      quote: "Estancia transformed an empty apartment into a sanctuary. The craftsmanship, the textures, the flow—everything feels timeless.",
      name: 'Javier Moreno',
      role: 'Interior Photographer',
      image: '/images/testimonial-4.jpg',
    },
    {
      quote: "We were amazed by how they captured our style and elevated it. The lighting, the finishes, the furniture—it's all perfectly balanced.",
      name: 'Lucía Hernández',
      role: 'Boutique Owner',
      image: '/images/testimonial-5.jpg',
    },
    {
      quote: "Every guest who walks in is in awe. Estancia didn't just design a space; they created a feeling we'll cherish for years.",
      name: 'Andrés López',
      role: 'Hotelier',
      image: '/images/testimonial-6.jpg',
    },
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
            * Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-2xl mx-auto leading-tight">
            Where Our Work Meets Their Words
          </h2>
        </motion.div>

        {/* Testimonials Grid - Masonry Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className={`${index % 3 === 1 ? 'lg:mt-12' : ''} ${index % 3 === 2 ? 'lg:mt-6' : ''}`}
            >
              <div className="polaroid transform hover:rotate-1 transition-transform duration-300">
                <div className="relative aspect-[3/4] overflow-hidden mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/300x400/141414/B87333?text=${testimonial.name.replace(/\s+/g, '+')}`;
                    }}
                  />
                </div>
                <div className="px-1">
                  <p className="text-sm font-medium text-[#B87333]">— {testimonial.name}</p>
                  <p className="text-xs text-[#B87333]/60 mt-1">{testimonial.role}</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm md:text-base text-[#B87333]/80 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
