import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Lightbulb, Coffee } from 'lucide-react';

const About = () => {
  const cards = [
    {
      title: 'Passionate Learner',
      description: 'Constantly exploring new technologies and frameworks to build better solutions.',
      icon: <Coffee className="w-8 h-8 text-brand-500" />,
    },
    {
      title: 'Problem Solver',
      description: 'Enjoy dissecting complex problems and translating ideas into clean, efficient workflows.',
      icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
    },
    {
      title: 'MERN Enthusiast',
      description: 'Diving deep into React, Node.js, Express, and MongoDB to master full-stack development.',
      icon: <Code className="w-8 h-8 text-primary-500" />,
    },
    {
      title: 'AI Explorer',
      description: 'Curious about artificial intelligence and integrating smart features into modern applications.',
      icon: <Server className="w-8 h-8 text-emerald-500" />,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 space-y-6 text-lg text-slate-600 dark:text-slate-400"
          >
            <p>
              I am a second-year Computer Engineering student at JSPM RSCOE, Pune with a strong foundation built through rigorous academic performance and a keen interest in programming.
            </p>
            <p>
              My journey started with C++ and basic web development, and recently expanded into the diverse MERN ecosystem and AI explorations. I actively participate in hackathons (like Weboreel and TechXplosion) which ignite my drive to innovate and create real-world impact.
            </p>
            <p>
              When I'm not studying or debugging code, I'm likely refining my problem-solving skills, building side projects, or brainstorming my next big idea!
            </p>
          </motion.div>
          
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4 bg-white dark:bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
