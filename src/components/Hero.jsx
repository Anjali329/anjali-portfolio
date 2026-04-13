import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <p className="text-brand-600 dark:text-brand-400 font-medium mb-3 text-lg">
              Hello, I am
            </p>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl mb-4 text-slate-900 dark:text-white tracking-tight">
              Anjali Kharade
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-700 dark:text-slate-300">
              Aspiring Software Engineer <br className="hidden md:block"/>
              <span className="text-gradient">& MERN and AI Enthusiast</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Second-year B.Tech Computer Engineering student at JSPM RSCOE. Passionate about building modern applications, exploring artificial intelligence, and participating in hackathons to solve real-world problems.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link 
                to="projects" 
                smooth={true} 
                duration={500}
                className="cursor-pointer inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-tech text-white font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                View Projects <ArrowRight className="ml-2" size={18} />
              </Link>
              
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 font-medium transition-all duration-300"
              >
                Download Resume <Download className="ml-2" size={18} />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Optional: We can add the user's photo instead of placeholder here */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-primary-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-4 bg-white dark:bg-slate-900 rounded-full border-4 border-white/50 dark:border-slate-800/50 shadow-2xl flex items-center justify-center font-heading text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-brand-600 to-primary-600">
                AK
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
