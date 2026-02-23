import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, X, Sparkles, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const historyRef = useRef(null);
  const teamRef = useRef(null);
  const valuesRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isStoryInView = useInView(storyRef, { once: true, margin: '-100px' });
  const isHistoryInView = useInView(historyRef, { once: true, margin: '-100px' });
  const isTeamInView = useInView(teamRef, { once: true, margin: '-100px' });
  const isValuesInView = useInView(valuesRef, { once: true, margin: '-100px' });

  const [activeExpertise, setActiveExpertise] = useState('01');

  const expertiseItems = [
    {
      id: '01',
      number: '/ 01',
      title: 'Interior Architecture',
      description: 'Designing structural layouts and flow with precision, ensuring every space is both functional and visually captivating.',
      features: ['Conceptualizing floor plans', 'Designing structural elements', 'Integrating architectural features', 'Coordinating with builders', 'Ensuring designs comply'],
    },
    { id: '02', number: '/ 02', title: 'Furniture Design', description: '', features: [] },
    { id: '03', number: '/ 03', title: 'Space Planning', description: '', features: [] },
    { id: '04', number: '/ 04', title: 'Material & Finish Selection', description: '', features: [] },
    { id: '05', number: '/ 05', title: 'Lighting Design', description: '', features: [] },
    { id: '06', number: '/ 06', title: 'Sustainable Design Solutions', description: '', features: [] },
  ];

  const teamMembers = [
    { name: 'Sophia Reynolds', role: 'Creative Director', image: '/images/team-1.jpg' },
    { name: 'Ethan Carter', role: 'Lead Interior Designer', image: '/images/team-2.jpg' },
    { name: 'Amelia Stone', role: 'Head of Architecture', image: '/images/team-3.jpg' },
    { name: 'Liam Harrington', role: 'Design Strategist', image: '/images/team-4.jpg' },
    { name: 'Olivia Bennett', role: 'Project Director', image: '/images/team-5.jpg' },
    { name: 'Daniel Foster', role: 'Client Relations Director', image: '/images/team-6.jpg' },
    { name: 'Charlotte Hayes', role: 'Innovation Director', image: '/images/team-7.jpg' },
  ];

  const values = [
    { number: '/01', title: 'Creativity at the Core', description: 'We believe every space should reflect individuality. Our designs are fueled by imagination and innovation.' },
    { number: '/02', title: 'Attention to Detail', description: 'From concept to completion, we ensure every detail is thoughtfully considered and executed with precision.' },
    { number: '/03', title: 'Client Collaboration', description: 'We work closely with our clients, valuing their input and vision throughout the design process.' },
    { number: '/04', title: 'Sustainable Practices', description: 'We incorporate eco-conscious methods and materials without compromising on luxury or aesthetics.' },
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
              * About us
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#B87333] leading-[1.1] max-w-4xl mx-auto">
              Beyond Interiors,<br />We Create Experiences
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Team Image */}
      <section className="w-full">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img
            src="/images/about-team.jpg"
            alt="Estancia Team"
            className="w-full h-[50vh] lg:h-[70vh] object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/1920x800/141414/B87333?text=Our+Team';
            }}
          />
        </motion.div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="bg-[#141414] py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
                * About us
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] leading-tight">
                Designing Spaces,<br />Crafting Stories
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-base lg:text-lg text-[#B87333]/80 leading-relaxed">
                At Estancia, we believe every space has a story waiting to be told. Our approach to interior design goes beyond just furniture and colors — it's about creating environments that inspire, comfort, and reflect your unique lifestyle.
              </p>
              <p className="text-base lg:text-lg text-[#B87333]/80 leading-relaxed">
                With years of expertise in transforming homes, offices, and commercial spaces, we combine creativity, functionality, and timeless design principles to deliver interiors that feel both personal and enduring.
              </p>
              <p className="text-base lg:text-lg text-[#B87333]/80 leading-relaxed">
                Our team works closely with you to understand your vision, ensuring that every detail — from layout to lighting — aligns perfectly with your taste and purpose.
              </p>
            </motion.div>
          </div>

          {/* Story Images */}
          <div className="grid grid-cols-2 gap-6 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="img-frame"
            >
              <img
                src="/images/story-1.jpg"
                alt="Design Process"
                className="w-full aspect-[4/3] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x450/141414/B87333?text=Design+Process';
                }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="img-frame mt-12"
            >
              <img
                src="/images/story-2.jpg"
                alt="Team Collaboration"
                className="w-full aspect-[4/3] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x450/141414/B87333?text=Collaboration';
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section ref={historyRef} className="relative min-h-[600px] lg:min-h-[800px]">
        <div className="absolute inset-0">
          <img
            src="/images/history-bg.jpg"
            alt="History Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/1920x1000/0A0A0A/B87333?text=History';
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 py-24 lg:py-32">
          <div className="w-full px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isHistoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="max-w-2xl mx-auto bg-[#141414] p-8 lg:p-12 text-center border border-[#B87333]/20"
            >
              <div className="w-12 h-12 bg-[#B87333] flex items-center justify-center mx-auto mb-6">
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
              <h2 className="text-3xl md:text-4xl font-light text-[#B87333] mb-6">
                Our History
              </h2>
              <p className="text-base text-[#B87333]/80 leading-relaxed mb-4">
                From the very beginning, our journey has been rooted in a vision to create spaces that are timeless, functional, and beautifully crafted. What started as a small initiative fueled by passion and craftsmanship quickly grew into a trusted name in construction and design.
              </p>
              <p className="text-base text-[#B87333]/80 leading-relaxed">
                Over the years, we have embraced innovation while staying true to traditional values of quality and precision. Each milestone has shaped us into who we are today — a company that balances modern technology with age-old artistry, delivering projects that stand the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="bg-[#0A0A0A] py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
                * Our Expertise
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-xl leading-tight">
                Mastering the Art of Space, From Vision to Reality
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors mt-6 lg:mt-0"
            >
              <Sparkles size={16} />
              Contact us
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="img-frame">
              <img
                src={`/images/expertise-${activeExpertise}.jpg`}
                alt="Expertise"
                className="w-full aspect-[4/5] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/500x625/141414/B87333?text=Expertise';
                }}
              />
            </div>
            <div>
              {expertiseItems.find(item => item.id === activeExpertise)?.description && (
                <div className="img-frame p-4 mb-6">
                  <div className="flex items-start gap-4">
                    <span className="text-sm text-[#B87333]/50">{expertiseItems.find(item => item.id === activeExpertise)?.number}</span>
                    <div>
                      <h3 className="text-xl font-medium text-[#B87333] mb-2">
                        {expertiseItems.find(item => item.id === activeExpertise)?.title}
                      </h3>
                      <p className="text-sm text-[#B87333]/70 mb-4">
                        {expertiseItems.find(item => item.id === activeExpertise)?.description}
                      </p>
                      <ul className="space-y-2">
                        {expertiseItems.find(item => item.id === activeExpertise)?.features.map((feature, idx) => (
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

              <div className="space-y-0">
                {expertiseItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveExpertise(item.id)}
                    className={`w-full flex items-center justify-between py-4 border-t border-[#B87333]/20 transition-colors ${
                      activeExpertise === item.id ? 'text-[#B87333]' : 'text-[#B87333]/60 hover:text-[#B87333]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-sm">{item.number}</span>
                      <span className="text-lg font-medium">{item.title}</span>
                    </div>
                    {activeExpertise === item.id ? <X size={20} /> : <Plus size={20} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="bg-[#141414] py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`img-frame group ${index === 7 ? 'hidden md:block' : ''}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/300x400/141414/B87333?text=${member.name.replace(/\s+/g, '+')}`;
                    }}
                  />
                </div>
                <div className="bg-[#0A0A0A] p-3 flex items-center justify-between border border-[#B87333]/20">
                  <div>
                    <p className="text-sm font-medium text-[#B87333]">{member.name}</p>
                    <p className="text-xs text-[#B87333]/60">{member.role}</p>
                  </div>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#B87333]/40 hover:text-[#B87333] transition-colors">
                    <Twitter size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
            
            {/* Team Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="img-frame bg-[#0A0A0A] p-6 flex flex-col items-center justify-center text-center border border-[#B87333]/20"
            >
              <div className="w-10 h-10 bg-[#B87333] flex items-center justify-center mb-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-[#0A0A0A]"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <p className="text-sm text-[#B87333]/80">
                Guiding a powerhouse of 70+ creative minds at Estancia.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="relative min-h-[600px]">
        <div className="absolute inset-0">
          <img
            src="/images/values-bg.jpg"
            alt="Values Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/1920x800/0A0A0A/B87333?text=Values';
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 py-24 lg:py-32">
          <div className="w-full px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-4">
                * Our Values
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-2xl mx-auto leading-tight">
                Driven by Values, Inspired by You
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="bg-[#141414] p-6 border border-[#B87333]/20"
                >
                  <span className="text-sm text-[#B87333]/50 mb-4 block">{value.number}</span>
                  <h3 className="text-lg font-medium text-[#B87333] mb-3">{value.title}</h3>
                  <p className="text-sm text-[#B87333]/70 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
