import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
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

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 max-w-lg w-full relative overflow-hidden group hover:shadow-xl transition-shadow"
          >
            {/* Background design elements */}
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-2xl group-hover:bg-brand-200 dark:group-hover:bg-brand-900/50 transition-colors"></div>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
              <div className="w-24 h-24 shrink-0 bg-gradient-to-br from-[#00A4EF] to-[#0078D4] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Award className="w-12 h-12 text-white" />
              </div>
              
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2 text-[#0078D4] dark:text-blue-400">
                  <CheckCircle size={16} />
                  <span className="text-xs font-bold tracking-wider uppercase">Verified Certification</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Azure Fundamentals
                </h3>
                <p className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Microsoft AZ-900
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-500">
                  Demonstrated foundational level knowledge of cloud services and how those services are provided with Microsoft Azure.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
