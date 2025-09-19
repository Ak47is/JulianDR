import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { Post } from '../../types';

interface FeaturedStackProps {
  posts: Post[];
}

const FeaturedStack: React.FC<FeaturedStackProps> = ({ posts }) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const handlePostClick = (slug: string) => {
    navigate(`/blogs/${slug}`);
  };

  // Create stacking effect with scroll
  const createStackTransform = (index: number) => {
    const start = index * 0.15;
    const end = start + 0.15;
    
    const y = useTransform(
      scrollYProgress,
      [start, end, end + 0.1],
      [0, -100, -200]
    );
    
    const scale = useTransform(
      scrollYProgress,
      [start, end],
      [1 - index * 0.05, 0.95 - index * 0.05]
    );
    
    const opacity = useTransform(
      scrollYProgress,
      [start, end, end + 0.1],
      [1, 0.8, 0]
    );

    return { y, scale, opacity };
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const scrollPosition = -rect.top;
      const progress = Math.max(0, Math.min(1, scrollPosition / (containerHeight - window.innerHeight)));
      
      const newActiveIndex = Math.floor(progress * posts.length);
      setActiveIndex(Math.min(newActiveIndex, posts.length - 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [posts.length]);

  if (!posts.length) return null;

  return (
    <section ref={containerRef} className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Playfair Display' }}
          >
            Featured Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore strategic frameworks, industry insights, and proven methodologies 
            that drive business transformation and sustainable growth.
          </p>
        </motion.div>

        {/* Featured Posts Stack */}
        <div className="relative">
          {posts.map((post, index) => {
            const { y, scale, opacity } = createStackTransform(index);
            const isActive = index === activeIndex;

            return (
              <motion.div
                key={post.id}
                style={{ y, scale, opacity }}
                className={`relative mb-8 last:mb-0 transition-all duration-500 ${
                  isActive ? 'z-20' : 'z-10'
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div
                  className={`bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-500 ${
                    isActive 
                      ? 'shadow-2xl ring-2 ring-purple-500/20' 
                      : 'shadow-lg hover:shadow-xl'
                  }`}
                  onClick={() => handlePostClick(post.slug)}
                >
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Content Side */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      {/* Post Meta */}
                      <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          <span>{post.readTime} min read</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag size={16} />
                          <span>{post.tags[0]}</span>
                        </div>
                        <div className="text-purple-600 font-medium">
                          Featured
                        </div>
                      </div>

                      {/* Title */}
                      <h3 
                        className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight"
                        style={{ fontFamily: 'Playfair Display' }}
                      >
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-600 text-lg leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {post.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1 bg-purple-50 text-purple-700 text-sm font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Read More Button */}
                      <motion.div
                        className="flex items-center text-purple-600 font-semibold group cursor-pointer"
                        whileHover={{ x: 5 }}
                      >
                        <span className="mr-2">Read Full Article</span>
                        <ArrowRight 
                          size={20} 
                          className="transition-transform duration-300 group-hover:translate-x-1" 
                        />
                      </motion.div>
                    </div>

                    {/* Visual Side */}
                    <div className="lg:p-8 flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
                      <div className="w-full h-full min-h-[300px] lg:min-h-[400px] bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-xl flex items-center justify-center text-white relative overflow-hidden">
                        {/* Abstract shapes */}
                        <motion.div
                          className="absolute top-1/4 left-1/4 w-24 h-24 bg-white/15 rounded-full blur-xl"
                          animate={{
                            x: [0, 20, 0],
                            y: [0, -10, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        <motion.div
                          className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                          animate={{
                            x: [0, -30, 0],
                            y: [0, 15, 0],
                            scale: [1, 0.9, 1]
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />

                        {/* Article Number */}
                        <div className="text-center">
                          <div 
                            className="text-6xl lg:text-8xl font-bold opacity-80 mb-4"
                            style={{ fontFamily: 'Playfair Display' }}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </div>
                          <div className="text-lg font-medium opacity-90">
                            Featured Article
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mt-12">
          <div className="flex space-x-2">
            {posts.map((_, index) => (
              <motion.div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-purple-600' : 'bg-gray-300'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>

        {/* View All Blogs CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.button
            onClick={() => navigate('/blogs')}
            className="inline-flex items-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-2">Explore All Articles</span>
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedStack;