import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Trophy, Target, PlayCircle } from 'lucide-react';

const Journey = () => {
  const journeys = [
    {
      title: "GenAI Hackathon",
      category: "Hackathon Project : KisanSetu",
      date: "Recent(12 hr)",
      description: "Collaborated to build an end-to-end support platform for farmers, integrating machine learning for disease detection and providing market insights.",
      icon: <Rocket />
    },
    {
      title: "Astitva DY Patil Hackathon",
      category: "Hackathon Project : Context Switcher",
      date: "2026(7 hr)",
      description: "Built a real time application for Context Switching for consuming less time to resume the actual work ",
      icon: <Trophy />
    },
    {
      title: "AI Symposium Versanix Hackathon",
      category: "Hackathon : Fake news Detector",
      date: "2026(6 hr)",
      description: "Built a real time application for detecting fake news using natural language processing and machine learning , trained model on vast dataset",
      icon: <Target />
    },
    {
      title: "Recursion C++ Quiz",
      category: "Skill Quiz",
      date: "2023",
      description: "Demonstrated strong grasp of object-oriented programming concepts and algorithmic logic in a competitive quiz format.",
      icon: <PlayCircle />
    }
  ];

  return (
    <section id="journey" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            My Journey & Activities
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeys.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col h-full hover:shadow-md transition-all group"
            >
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300 w-max mb-4">
                {item.icon}
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{item.category}</h4>
                <span className="text-sm font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full w-max mb-4">
                  {item.date}
                </span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;