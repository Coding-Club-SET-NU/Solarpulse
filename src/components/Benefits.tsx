import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Leaf, Zap, Wallet, Home, Sun } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Wallet,
      title: 'Financial Savings',
      desc: 'Reduce or completely eliminate your monthly electricity bills. Solar energy is a hedge against rising utility costs.',
      color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500'
    },
    {
      icon: Leaf,
      title: 'Environmental Impact',
      desc: 'Solar is a clean, renewable energy source. By switching, you significantly reduce your carbon footprint and help fight climate change.',
      color: 'bg-green-50 dark:bg-green-900/20 text-green-500'
    },
    {
      icon: Zap,
      title: 'Energy Independence',
      desc: 'Generate your own power and become less dependent on the grid. Add a battery for backup during outages.',
      color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-500'
    },
    {
      icon: TrendingUp,
      title: 'Increased Property Value',
      desc: 'Homes with solar panels often sell faster and at a higher price than those without. It is an investment in your property.',
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-500'
    },
    {
      icon: Home,
      title: 'Low Maintenance',
      desc: 'Solar systems have no moving parts and require very little maintenance. Most panels come with a 25-year warranty.',
      color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-500'
    },
    {
      icon: Sun,
      title: 'Government Incentives',
      desc: 'Take advantage of federal tax credits, state rebates, and net metering programs that make solar more affordable than ever.',
      color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-500'
    }
  ];

  return (
    <div className="py-12 space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-6">The Power of Clean Energy</h1>
        <p className="text-lg text-stone-600 dark:text-stone-400">
          Switching to solar is more than just a financial decision—it\'s a commitment to a sustainable future for our planet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-100 dark:border-stone-800 hover:shadow-md transition-shadow"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${benefit.color}`}>
              <benefit.icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-4">{benefit.title}</h3>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed">{benefit.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-amber-500 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to see your potential?</h2>
          <p className="text-amber-50 text-lg">
            Our calculator uses real-time data to give you the most accurate estimation for your specific location.
          </p>
        </div>
        <button className="bg-white text-amber-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-colors whitespace-nowrap">
          Start Calculating
        </button>
      </div>
    </div>
  );
};
