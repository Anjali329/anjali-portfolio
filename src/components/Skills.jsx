import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 85 },
        { name: "JavaScript", level: 75 },
        { name: "HTML / CSS", level: 90 },
      ]
    },
    {
      title: "Frameworks & Dev",
      skills: [
        { name: "React.js", level: 50 },
        { name: "Node.js (Basic)", level: 70 },
        { name : "Express.js (Basic)", level: 70},
      ]
    },
    {
      title: "Core Subjects",
      skills: [
        { name: "Operating system", level: 75 },
        { name: "Database Management", level: 60 },
        { name : "Data Structures & Algorithms", level: 65},
      ]
    },
    {
      title: "Soft Skills",
      skills: [
        { name: "Problem Solving", level: 90 },
        { name: "Team Leadership", level: 85 },
        { name: "Communication", level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            Technical Skills
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-transform duration-300"
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 text-center">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1 text-sm font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-brand-600 dark:text-brand-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (catIndex * 0.1) }}
                        className="bg-gradient-tech h-2 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
