import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Trophy, Target, PlayCircle } from 'lucide-react';

const Journey = () => {
  const journeys = [
    {
      title: "KisanSetu Platform Development",
      category: "Hackathon Project",
      date: "Recent",
      description: "Collaborated to build an end-to-end support platform for farmers, integrating machine learning for disease detection and providing market insights.",
      icon: <Rocket />
    },
    {
      title: "AR/VR Competition Finalist",
      category: "Competition",
      date: "2024",
      description: "Reached the final rounds of an intense AR/VR innovation competition, designing immersive concepts and user interactions.",
      icon: <Trophy />
    },
    {
      title: "TechXplosion Hackathon",
      category: "Hackathon",
      date: "2023",
      description: "Participated and built rapid prototypes under 24 hours, enhancing teamwork and full-stack development skills under pressure.",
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="space-y-8">
          {journeys.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row gap-6 items-start hover:shadow-md transition-all group"
            >
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <span className="text-sm font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full mt-2 sm:mt-0 w-max">
                    {item.date}
                  </span>
                </div>
                <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">{item.category}</h4>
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
