import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://linkedin.com/in/juliandrozario',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/juliandrozario',
      color: 'hover:text-blue-300'
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:julian@rozario.consulting',
      color: 'hover:text-green-400'
    },
    {
      name: 'Website',
      icon: Globe,
      href: 'https://rozario.consulting',
      color: 'hover:text-purple-400'
    }
  ];

  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <motion.h3 
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: 'Playfair Display' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Julian D Rozario
              </motion.h3>
              <motion.p 
                className="text-gray-400 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Digital Marketer & Business Consultant specializing in licensing advisory services. 
                Helping businesses unlock new revenue streams through strategic partnerships and 
                intellectual property monetization.
              </motion.p>
              
              {/* Social Links */}
              <motion.div 
                className="flex space-x-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 bg-gray-800 rounded-lg transition-all duration-300 ${social.color} hover:bg-gray-700 hover:scale-110`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.name}
                    >
                      <IconComponent size={20} />
                    </motion.a>
                  );
                })}
              </motion.div>
            </div>

            {/* Services Section */}
            <div>
              <motion.h4 
                className="text-lg font-semibold mb-4 text-purple-400"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Services
              </motion.h4>
              <motion.ul 
                className="space-y-2 text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Digital Marketing Strategy
                </li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Business Consulting
                </li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Licensing Advisory
                </li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Strategic Partnerships
                </li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">
                  Revenue Optimization
                </li>
              </motion.ul>
            </div>

            {/* Contact Section */}
            <div>
              <motion.h4 
                className="text-lg font-semibold mb-4 text-purple-400"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Get In Touch
              </motion.h4>
              <motion.div 
                className="space-y-3 text-gray-400"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="hover:text-white transition-colors duration-200">
                  Ready to unlock new revenue streams?
                </p>
                <motion.a
                  href="mailto:julian@rozario.consulting"
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start a Conversation
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-800 py-6 text-center text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p>
            © {currentYear} Julian D Rozario. All rights reserved. Built with passion for innovation.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;