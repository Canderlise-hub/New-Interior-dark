import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

const Contact = () => {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    subject: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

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
              * Contact
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#B87333] leading-[1.1] max-w-4xl mx-auto">
              Let's Create Interiors<br />Worth Remembering
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section ref={formRef} className="bg-[#141414] pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12 pt-24 lg:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="img-frame"
            >
              <img
                src="/images/contact-image.jpg"
                alt="Contact"
                className="w-full aspect-[4/5] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x750/141414/B87333?text=Contact';
                }}
              />
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-[#B87333] mb-2">
                      First Name<span className="text-[#B87333]">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Jane"
                      className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#B87333] mb-2">
                      Last Name<span className="text-[#B87333]">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Smith"
                      className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#B87333] mb-2">
                    Subject<span className="text-[#B87333]">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Write your subject here..."
                    className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-[#B87333] mb-2">
                      Email<span className="text-[#B87333]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#B87333] mb-2">
                      Phone<span className="text-[#B87333]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+00 1234567890"
                      className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#B87333] mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="My Company Inc."
                    className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#B87333] mb-2">
                    Message<span className="text-[#B87333]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="My message is..."
                    rows={5}
                    className="w-full bg-transparent border border-[#B87333]/30 px-4 py-3 text-[#B87333] placeholder-[#B87333]/40 focus:outline-none focus:border-[#B87333] transition-colors resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#B87333] text-white px-8 py-4 text-sm font-medium hover:bg-[#C9894D] transition-colors"
                >
                  <Sparkles size={16} />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
