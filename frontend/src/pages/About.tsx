import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail, Globe, Award, Users, TrendingUp, Lightbulb } from 'lucide-react';
import Layout from '../components/Layout/Layout';
import { mockApi } from '../lib/mockApi';
import { Author } from '../types';

const About: React.FC = () => {
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAuthor = async () => {
      try {
        const authorData = await mockApi.getAuthor();
        setAuthor(authorData);
      } catch (error) {
        console.error('Error loading author data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAuthor();
  }, []);

  const services = [
    {
      icon: TrendingUp,
      title: 'Digital Marketing Strategy',
      description: 'Comprehensive digital marketing frameworks that drive measurable growth and optimize customer acquisition costs.',
      features: ['ROI Optimization', 'Multi-channel Strategy', 'Performance Analytics', 'Growth Hacking']
    },
    {
      icon: Users,
      title: 'Strategic Partnerships',
      description: 'Identifying, developing, and managing high-value partnerships that accelerate market expansion and revenue growth.',
      features: ['Partner Identification', 'Relationship Management', 'Joint Venture Structuring', 'Performance Optimization']
    },
    {
      icon: Award,
      title: 'Licensing Advisory',
      description: 'Maximizing intellectual property value through strategic licensing agreements and monetization strategies.',
      features: ['IP Valuation', 'License Negotiation', 'Revenue Optimization', 'Legal Framework']
    },
    {
      icon: Lightbulb,
      title: 'Business Consulting',
      description: 'End-to-end business transformation consulting focused on sustainable growth and operational excellence.',
      features: ['Digital Transformation', 'Process Optimization', 'Revenue Diversification', 'Strategic Planning']
    }
  ];

  const achievements = [
    { number: '10+', label: 'Years Experience' },
    { number: '100+', label: 'Projects Completed' },
    { number: '50+', label: 'Successful Partnerships' },
    { number: '25M+', label: 'Revenue Generated' }
  ];

  if (loading) {
    return (
      <Layout className="min-h-screen bg-gray-900">
        <div className="min-h-screen flex items-center justify-center">
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-4 h-4 bg-purple-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            />
            <motion.div
              className="w-4 h-4 bg-purple-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div
              className="w-4 h-4 bg-purple-600 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            />
          </motion.div>
        </div>
      </Layout>
    );
  }

  if (!author) {
    return (
      <Layout className="min-h-screen bg-gray-900">
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">Unable to load author information.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout className="bg-gray-900">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 
                className="text-4xl lg:text-5xl font-bold text-white mb-6"
                style={{ fontFamily: 'Playfair Display' }}
              >
                About {author.name}
              </h1>
              <p className="text-xl text-purple-300 mb-8 leading-relaxed">
                {author.title}
              </p>
              <div className="prose prose-lg text-gray-300 max-w-none">
                <p className="leading-relaxed">{author.bio}</p>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4 mt-8">
                {author.social.linkedin && (
                  <motion.a
                    href={author.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </motion.a>
                )}
                {author.social.twitter && (
                  <motion.a
                    href={author.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-blue-400/20 hover:bg-blue-400 text-blue-300 hover:text-white rounded-lg transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label="Twitter"
                  >
                    <Twitter size={20} />
                  </motion.a>
                )}
                {author.social.email && (
                  <motion.a
                    href={`mailto:${author.social.email}`}
                    className="p-3 bg-green-600/20 hover:bg-green-600 text-green-400 hover:text-white rounded-lg transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </motion.a>
                )}
                {author.social.website && (
                  <motion.a
                    href={author.social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-purple-600/20 hover:bg-purple-600 text-purple-400 hover:text-white rounded-lg transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label="Website"
                  >
                    <Globe size={20} />
                  </motion.a>
                )}
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="w-full max-w-md h-96 bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-900 rounded-2xl flex items-center justify-center text-white relative overflow-hidden">
                {/* Abstract shapes for professional photo placeholder */}
                <motion.div
                  className="absolute top-1/4 left-1/4 w-20 h-20 bg-white/10 rounded-full blur-xl"
                  animate={{
                    x: [0, 15, 0],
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
                  className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white/5 rounded-full blur-2xl"
                  animate={{
                    x: [0, -20, 0],
                    y: [0, 10, 0],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                <div className="text-center z-10">
                  <div className="text-6xl font-bold mb-4 opacity-90">JDR</div>
                  <div className="text-lg font-medium opacity-80">Professional</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div 
                  className="text-3xl lg:text-4xl font-bold text-purple-400 mb-2"
                  style={{ fontFamily: 'Playfair Display' }}
                >
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 
              className="text-3xl lg:text-4xl font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display' }}
            >
              How I Can Help Your Business
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive consulting services designed to unlock your business potential 
              through strategic partnerships, intellectual property optimization, and 
              innovative digital marketing approaches.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:bg-gray-800/50 hover:border-gray-600 transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-purple-600/20 rounded-lg mr-4">
                      <IconComponent className="text-purple-400" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-400">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900/50 via-indigo-900/30 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Accelerate Your Growth?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let's discuss how strategic partnerships, licensing opportunities, and optimized 
            digital marketing can transform your business and unlock new revenue streams.
          </motion.p>
          <motion.a
            href={`mailto:${author.social.email}`}
            className="inline-flex items-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail className="mr-2" size={20} />
            Schedule a Consultation
          </motion.a>
        </div>
      </section>
    </Layout>
  );
};

export default About;