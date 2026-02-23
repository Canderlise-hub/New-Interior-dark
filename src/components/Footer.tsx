import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail('');
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#B87333]">
      {/* Instagram Section */}
      <div className="bg-[#141414] py-16 border-b border-[#B87333]/20">
        <div className="w-full px-6 lg:px-12">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest text-[#B87333]/70 mb-3">
              * Follow on Instagram
            </p>
            <h3 className="text-3xl md:text-4xl font-light text-[#B87333]">
              Follow the Journey of<br />Spaces We Create
            </h3>
          </div>
          
          {/* Instagram Grid */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <a
                key={item}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square bg-[#1E1E1E] overflow-hidden img-frame hover-lift"
              >
                <img
                  src={`/images/instagram-${item}.jpg`}
                  alt={`Instagram ${item}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/200x200/141414/B87333?text=IG${item}`;
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="w-full px-6 lg:px-12">
          {/* Logo and Tagline */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#B87333] flex items-center justify-center">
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
            </div>
            <p className="text-lg text-[#B87333]/80">
              Designing spaces that inspire, one detail at a time.
            </p>
          </div>

          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Contact */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#B87333] mb-6">
                Contact
              </h4>
              <div className="space-y-4 text-sm">
                <p className="text-[#B87333]/60">
                  Downtown Dubai, Burj Khalifa District<br />
                  Dubai, United Arab Emirates
                </p>
                <a
                  href="mailto:hello@estancia.com"
                  className="block text-[#B87333] hover:text-[#C9894D] transition-colors"
                >
                  hello@estancia.com
                </a>
                <a
                  href="tel:+0112345678901"
                  className="block text-[#B87333] hover:text-[#C9894D] transition-colors"
                >
                  +01 12345678901
                </a>
              </div>
            </div>

            {/* Sitemap */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#B87333] mb-6">
                Sitemap
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/about', label: 'About' },
                  { path: '/projects', label: 'Projects' },
                  { path: '/news', label: 'News' },
                  { path: '/contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-[#B87333]/60 hover:text-[#B87333] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#B87333] mb-6">
                Socials
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B87333]/60 hover:text-[#B87333] transition-colors flex items-center gap-2"
                  >
                    <Instagram size={16} />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B87333]/60 hover:text-[#B87333] transition-colors flex items-center gap-2"
                  >
                    <Twitter size={16} />
                    Twitter(X)
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B87333]/60 hover:text-[#B87333] transition-colors flex items-center gap-2"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#B87333] mb-6">
                Sign up for our newsletter
              </h4>
              <form onSubmit={handleSubmit} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email*"
                  className="flex-1 bg-transparent border-b border-[#B87333]/50 text-[#B87333] placeholder-[#B87333]/40 py-2 text-sm focus:outline-none focus:border-[#B87333]"
                />
                <button
                  type="submit"
                  className="text-[#B87333] hover:text-[#C9894D] transition-colors px-2"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[#B87333]/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-xs text-[#B87333]/40">
                <Link to="/privacy" className="hover:text-[#B87333] transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-[#B87333] transition-colors">
                  Terms & Conditions
                </Link>
                <Link to="/disclaimer" className="hover:text-[#B87333] transition-colors">
                  Disclaimer
                </Link>
              </div>
              <p className="text-xs text-[#B87333]/40">
                Design & Developed by{' '}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B87333] hover:text-[#C9894D] transition-colors"
                >
                  Estancia Team
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
