import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Globe, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="space-y-16 py-12">
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-6 tracking-tight">Our Mission</h1>
        <p className="text-xl text-stone-600 dark:text-stone-400 leading-relaxed">
          SolarPulse was founded with a simple goal: to make solar energy accessible, understandable, and actionable for everyone. We believe that the transition to clean energy shouldn't be complicated.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: Shield, title: 'Transparency', desc: 'No hidden costs or biased data. Just pure, accurate estimations.' },
          { icon: Users, title: 'Community', desc: 'Empowering thousands of homeowners to take control of their energy.' },
          { icon: Globe, title: 'Sustainability', desc: 'Committed to reducing the global carbon footprint, one roof at a time.' },
          { icon: Award, title: 'Expertise', desc: 'Built by energy professionals and data scientists.' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm"
          >
            <div className="bg-amber-50 dark:bg-amber-900/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <item.icon className="h-6 w-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">{item.title}</h3>
            <p className="text-stone-600 dark:text-stone-400">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <section className="bg-stone-900 dark:bg-stone-800 text-white p-12 rounded-[3rem] overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Join the Revolution</h2>
          <p className="text-stone-300 text-lg mb-8">
            We're more than just a calculator. We're a partner in your journey toward energy independence. Our tools are designed to give you the confidence to make the switch.
          </p>
          <div className="flex space-x-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500">10k+</div>
              <div className="text-sm text-stone-400">Users</div>
            </div>
            <div className="w-px h-12 bg-stone-700"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500">50MW</div>
              <div className="text-sm text-stone-400">Estimated</div>
            </div>
            <div className="w-px h-12 bg-stone-700"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500">98%</div>
              <div className="text-sm text-stone-400">Accuracy</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Globe className="w-full h-full" />
        </div>
      </section>
    </div>
  );
};
