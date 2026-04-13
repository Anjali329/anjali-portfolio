import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, FileCheck } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech Computer Engineering",
      institution: "JSPM RSCOE, Tathawade, Pune",
      year: "2024 – Present",
      badge: "2nd Year",
      score: "CGPA: 9.55",
      scoreColor: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800/30",
      description: "Focusing on core computer science, algorithms, MERN stack, and AI-driven application development.",
      icon: <GraduationCap className="w-7 h-7" />,
      iconBg: "bg-gradient-to-br from-brand-500 to-primary-600",
    },
    {
      degree: "MHT-CET",
      institution: "Maharashtra Common Entrance Test",
      year: "2024",
      badge: "State Exam",
      score: "96.93 Percentile",
      scoreColor: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/30",
      description: "Secured an outstanding percentile in the Maharashtra state-level engineering entrance examination.",
      icon: <FileCheck className="w-7 h-7" />,
      iconBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Science Stream — Maharashtra Board",
      year: "2022 – 2023",
      badge: "Class 12",
      score: "Score: 86.83%",
      scoreColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800/30",
      description: "Built a strong academic foundation in Physics, Chemistry, and Mathematics.",
      icon: <BookOpen className="w-7 h-7" />,
      iconBg: "bg-gradient-to-br from-emerald-400 to-teal-600",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Maharashtra Board",
      year: "2020 – 2021",
      badge: "Class 10",
      score: "Score: 93.00%",
      scoreColor: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800/30",
      description: "Excelled in fundamentals with an exceptional board examination performance.",
      icon: <Award className="w-7 h-7" />,
      iconBg: "bg-gradient-to-br from-amber-400 to-orange-500",
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            Education
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        {/* Horizontal cards grid — 4 columns on large screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Coloured top bar */}
              <div className={`h-2 w-full ${edu.iconBg}`}></div>

              <div className="p-6 flex flex-col h-full">
                {/* Icon + badge row */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${edu.iconBg} flex items-center justify-center text-white shadow-md`}>
                    {edu.icon}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {edu.badge}
                  </span>
                </div>

                {/* Year */}
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1">{edu.year}</p>

                {/* Degree */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 leading-snug">
                  {edu.degree}
                </h3>

                {/* Institution */}
                <p className="text-sm font-medium text-brand-600 dark:text-brand-400 mb-4">
                  {edu.institution}
                </p>

                {/* Score badge */}
                <span className={`self-start inline-block py-1 px-3 rounded-lg text-sm font-bold border mb-4 ${edu.scoreColor}`}>
                  {edu.score}
                </span>

                {/* Description */}
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-auto">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
