import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles } from 'lucide-react';

const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const articles = [
    {
      title: 'Estancia Unveils a New Furniture Line',
      excerpt: 'Our latest collection blends modern form with everyday function',
      image: '/images/news-1.jpg',
    },
    {
      title: 'The Future of Modern & Luxury Living',
      excerpt: 'Innovative spaces that embrace technology, comfort, and sustainability.',
      image: '/images/news-2.jpg',
    },
    {
      title: 'Estancia Unveils a Bold Step',
      excerpt: 'Innovation meets timeless elegance in Estancia\'s latest milestone.',
      image: '/images/news-3.jpg',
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
            * News
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#B87333] max-w-2xl mx-auto leading-tight">
            Latest from the World of Estancia
          </h2>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {articles.map((article, index) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
            >
              <Link to="/news" className="block img-frame group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/400x300/141414/B87333?text=${article.title.replace(/\s+/g, '+')}`;
                    }}
                  />
                </div>
                <div className="bg-[#0A0A0A] p-5 border border-[#B87333]/20">
                  <h3 className="text-lg font-medium text-[#B87333] mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-[#B87333]/70 mb-4 line-clamp-2">{article.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-[#B87333] font-medium">
                    <Sparkles size={14} />
                    Read more
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <Link
            to="/news"
            className="inline-flex items-center gap-2 bg-[#B87333] text-white px-6 py-3 text-sm font-medium hover:bg-[#C9894D] transition-colors"
          >
            <Sparkles size={16} />
            View all News
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsSection;
