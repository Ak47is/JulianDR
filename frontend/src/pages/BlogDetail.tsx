import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, ArrowLeft, Share2, User, ChevronUp } from 'lucide-react';
import Layout from '../components/Layout/Layout';
import { mockApi } from '../lib/mockApi';
import { Post } from '../types';

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const loadPost = async () => {
      if (!slug) {
        navigate('/blogs');
        return;
      }

      try {
        const postData = await mockApi.getPost(slug);
        if (postData) {
          setPost(postData);
        } else {
          navigate('/blogs');
        }
      } catch (error) {
        console.error('Error loading post:', error);
        navigate('/blogs');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug, navigate]);

  useEffect(() => {
    const handleScroll = () => {
      const articleElement = document.querySelector('#article-content');
      if (!articleElement) return;

      const articleTop = articleElement.offsetTop;
      const articleHeight = articleElement.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollTop = window.scrollY;

      // Calculate reading progress
      const startReading = articleTop - windowHeight / 2;
      const finishReading = articleTop + articleHeight - windowHeight;
      const progress = Math.max(0, Math.min(100, 
        ((scrollTop - startReading) / (finishReading - startReading)) * 100
      ));

      setReadingProgress(progress);
      setShowBackToTop(scrollTop > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sharePost = () => {
    if (navigator.share && post) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) {
    return (
      <Layout className="min-h-screen bg-gray-900">
        <div className="pt-32 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center py-20">
              <motion.div
                className="flex items-center space-x-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-4 bg-purple-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout className="min-h-screen bg-gray-900">
        <div className="pt-32 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Article not found</h1>
            <Link
              to="/blogs"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Articles
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout className="min-h-screen bg-gray-900">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <motion.div
          className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: readingProgress / 100 }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/blogs"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              Back to Articles
            </Link>
          </motion.div>

          {/* Article Header */}
          <motion.header
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{post.readTime} min read</span>
              </div>
              <div className="flex items-center gap-1">
                <User size={14} />
                <span>{post.author.name}</span>
              </div>
              {post.views && (
                <div>
                  <span>{post.views} views</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 
              className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display' }}
            >
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {post.excerpt}
            </p>

            {/* Tags and Share */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1 px-3 py-1 bg-gray-800/50 border border-gray-700 text-gray-300 text-sm rounded-full"
                  >
                    <Tag size={12} />
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={sharePost}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-300"
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </motion.header>

          {/* Article Content */}
          <motion.article
            id="article-content"
            className="prose prose-lg prose-invert max-w-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: '1.125rem',
              lineHeight: '1.8',
              color: '#d1d5db'
            }}
          >
            <div 
              className="blog-content"
              dangerouslySetInnerHTML={{ 
                __html: post.content.replace(/\n/g, '<br />').replace(/#{1,6}\s/g, match => {
                  const level = match.trim().length;
                  return `<h${level} style="font-family: 'Playfair Display'; color: white; margin-top: 2rem; margin-bottom: 1rem;">`;
                }).replace(/\*\*(.*?)\*\*/g, '<strong style="color: white;">$1</strong>')
              }}
            />
          </motion.article>

          {/* Author Bio */}
          <motion.div
            className="mt-16 p-8 bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{post.author.name}</h3>
                <p className="text-purple-400 mb-3">{post.author.title}</p>
                <p className="text-gray-300 leading-relaxed">{post.author.bio}</p>
                
                {/* Social Links */}
                <div className="flex space-x-4 mt-4">
                  {post.author.social.linkedin && (
                    <a
                      href={post.author.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      LinkedIn
                    </a>
                  )}
                  {post.author.social.twitter && (
                    <a
                      href={post.author.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-blue-300 transition-colors"
                    >
                      Twitter
                    </a>
                  )}
                  {post.author.social.email && (
                    <a
                      href={`mailto:${post.author.social.email}`}
                      className="text-gray-400 hover:text-green-400 transition-colors"
                    >
                      Email
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-2xl transition-all duration-300 z-50"
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </Layout>
  );
};

export default BlogDetail;