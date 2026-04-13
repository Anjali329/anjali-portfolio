import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "KisanSetu",
      description: "End-to-end farmer support platform providing crop guidance, disease detection mapping, and market prices insights to aid agricultural yield.",
      techStack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
      github: "https://github.com/Anjali329",
      demo: "#",
      image: "bg-gradient-to-br from-emerald-400 to-green-600"
    },
    {
      title: "Quiz App",
      description: "Interactive application for taking quizzes across various categories, featuring dynamic scoring, timer, and progressive difficulty capabilities.",
      techStack: ["React", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/Anjali329",
      demo: "#",
      image: "bg-gradient-to-br from-purple-400 to-indigo-600"
    },
    {
      title: "Smart Expense Tracker",
      description: "Personal finance management tool enabling users to track expenditures, visualize spending habits, and construct sustainable budgets.",
      techStack: ["MERN Stack", "Chart.js", "Framer Motion"],
      github: "https://github.com/Anjali329",
      demo: "#",
      image: "bg-gradient-to-br from-blue-400 to-cyan-600"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 w-full ${project.image} relative overflow-hidden flex items-center justify-center`}>
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
                 <h3 className="text-3xl font-bold font-heading text-white opacity-90 drop-shadow-md">{project.title}</h3>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-500 transition-colors">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <a href={project.github} className="flex items-center text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">
                    <FaGithub size={16} className="mr-1" /> Code
                  </a>
                  <a href={project.demo} className="flex items-center text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400 transition-colors">
                    <ExternalLink size={16} className="mr-1" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
