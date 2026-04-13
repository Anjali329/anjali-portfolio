import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, Code } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Azure Fundamentals",
      issuer: "Microsoft AZ-900",
      description: "Demonstrated foundational level knowledge of cloud services and how those services are provided with Microsoft Azure.",
      icon: <Award className="w-12 h-12 text-white" />,
      image: '/anjali_azure_certificate.png',
      gradient: "from-[#00A4EF] to-[#0078D4]",
      badgeColor: "text-[#0078D4] dark:text-blue-400",
      bgColor: "bg-gradient-to-br from-[#00A4EF] to-[#0078D4]",
      glowColor: "shadow-blue-500/30"
    },
    {
      title: "Full Stack Web Development",
      issuer: "Code With Harry",
      description: "Comprehensive course covering frontend technologies (HTML, CSS, JavaScript, React) and backend development (Node.js, Express, MongoDB) with project-based learning.",
      icon: <Code className="w-12 h-12 text-white" />,
      image: '/anjali_certificate_CWH.png',
      gradient: "from-orange-400 to-red-500",
      badgeColor: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-gradient-to-br from-orange-400 to-red-500",
      glowColor: "shadow-orange-500/30"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4"
          >
            Licenses & Certifications
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "64px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-tech mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:shadow-xl transition-shadow"
            >
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-2xl group-hover:bg-brand-200 dark:group-hover:bg-brand-900/50 transition-colors"></div>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                <div className={`w-24 h-24 shrink-0 ${cert.bgColor} rounded-2xl flex items-center justify-center shadow-lg ${cert.glowColor}`}>
                  {cert.icon}
                </div>
                
                <div className="text-center sm:text-left">
                  <div className={`flex items-center justify-center sm:justify-start gap-2 mb-2 ${cert.badgeColor}`}>
                    <CheckCircle size={16} />
                    <span className="text-xs font-bold tracking-wider uppercase">Verified Certification</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-1">
                    {cert.issuer}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-500">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="w-full h-56 object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;