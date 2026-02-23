import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles } from 'lucide-react';

const News = () => {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isGridInView = useInView(gridRef, { once: true, margin: '-100px' });

  const featuredArticle = {
    title: 'The Future of Modern & Luxury Living',
    excerpt: 'Innovative spaces that embrace technology, comfort, and sustainability.',
    image: '/images/news-featured.jpg',
  };

  const articles = [
    { title: 'Estancia Unveils a Bold Step', excerpt: 'Innovation meets timeless elegance in Estancia\'s latest milestone.', image: '/images/news-1.jpg' },
    { title: 'The Future of Modern & Luxury Living', excerpt: 'Innovative spaces that embrace technology, comfort, and sustainability.', image: '/images/news-2.jpg' },
    { title: 'Estancia Unveils a New Furniture Line', excerpt: 'Our latest collection blends modern form with everyday function', image: '/images/news-3.jpg' },
    { title: 'Estancia Introduces the Artisan Series', excerpt: 'Celebrating timeless craftsmanship with a modern twist.', image: '/images/news-4.jpg' },
    { title: 'Estancia Redefines Comfort with its Signature Lounge', excerpt: 'Where timeless design meets everyday relaxation.', image: '/images/news-5.jpg' },
    { title: 'Estancia Expands Globally Its Design Horizons', excerpt: 'Bringing international creativity to craft living experiences.', image: '/images/news-6.jpg' },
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
              * News
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-[#B87333] leading-[1.1] max-w-4xl mx-auto">
              Beyond Design:<br />The Estancia Newsroom
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="bg-[#141414] pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/1920x600/141414/B87333?text=Featured+Article';
                }}
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 bg-gradient-to-t from-black/80 to-transparent">
              <div className="max-w-xl">
                <h2 className="text-2xl lg:text-3xl font-medium text-[#B87333] mb-2">{featuredArticle.title}</h2>
                <p className="text-[#B87333]/80 mb-4">{featuredArticle.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm text-[#B87333] font-medium">
                  <Sparkles size={14} />
                  Read more
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section ref={gridRef} className="bg-[#0A0A0A] py-12 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B87333]/50 to-transparent" />
        <div className="w-full px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isGridInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="img-frame group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/600x450/141414/B87333?text=${article.title.replace(/\s+/g, '+')}`;
                    }}
                  />
                </div>
                <div className="bg-[#141414] p-5 border border-[#B87333]/20">
                  <h3 className="text-lg font-medium text-[#B87333] mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-[#B87333]/70 mb-4 line-clamp-2">{article.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-[#B87333] font-medium">
                    <Sparkles size={14} />
                    Read more
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default News;
