import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const contactLinks = [
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: "kharadeanjali76@gmail.com",
      href: "mailto:kharadeanjali76@gmail.com",
      color: "from-red-500 to-pink-500",
      hoverBg: "hover:bg-red-500/10"
    },
    {
      icon: <FaGithub size={24} />,
      label: "GitHub",
      value: "github.com/Anjali329",
      href: "https://github.com/Anjali329",
      color: "from-slate-700 to-slate-900",
      hoverBg: "hover:bg-slate-500/10"
    },
    {
      icon: <FaLinkedin size={24} />,
      label: "LinkedIn",
      value: "linkedin.com/in/anjali-kharade",
      href: "https://www.linkedin.com/in/anjali-kharade/",
      color: "from-blue-500 to-blue-600",
      hoverBg: "hover:bg-blue-500/10"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Feel free to reach out via any of these platforms. I'd love to connect!
          </p>
        </div>

        {/* Horizontal Contact Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {contactLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 ${link.hoverBg}`}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${link.color} flex items-center justify-center text-white shadow-lg`}>
                {link.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {link.label}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 break-all">
                  {link.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;