import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How much does a solar system cost?",
      a: "The cost varies based on system size, location, and equipment quality. On average, a residential system costs between $15,000 and $25,000 before incentives. With federal tax credits, this can be reduced by 30%."
    },
    {
      q: "Do solar panels work on cloudy days?",
      a: "Yes, solar panels still generate electricity on cloudy days, though at a reduced rate (typically 10-25% of their full capacity). They rely on light, not just direct heat from the sun."
    },
    {
      q: "How long do solar panels last?",
      a: "Most modern solar panels are designed to last 25 to 30 years. Most manufacturers provide a performance warranty guaranteeing at least 80% output after 25 years."
    },
    {
      q: "What is net metering?",
      a: "Net metering is a billing mechanism that credits solar energy system owners for the electricity they add to the grid. If you produce more than you use, your meter runs backward, giving you credits for future use."
    },
    {
      q: "Will solar panels damage my roof?",
      a: "When installed correctly by professionals, solar panels do not damage your roof. In fact, they can protect the portion of the roof they cover from weathering and UV rays."
    },
    {
      q: "Do I need a battery with my solar system?",
      a: "A battery is not required but is highly recommended if you want backup power during outages or if your utility doesn't offer favorable net metering rates."
    }
  ];

  return (
    <div className="py-12 max-w-3xl mx-auto space-y-12">
      <div className="text-center">
        <div className="inline-flex items-center justify-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl mb-6">
          <HelpCircle className="h-6 w-6 text-amber-500" />
        </div>
        <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-stone-600 dark:text-stone-400">
          Everything you need to know about making the switch to solar.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div 
            key={i}
            className="border border-stone-100 dark:border-stone-800 rounded-3xl overflow-hidden bg-white dark:bg-stone-900"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
            >
              <span className="text-lg font-bold text-stone-900 dark:text-white pr-8">{faq.q}</span>
              {openIndex === i ? (
                <Minus className="h-5 w-5 text-amber-500 flex-shrink-0" />
              ) : (
                <Plus className="h-5 w-5 text-stone-400 flex-shrink-0" />
              )}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 text-stone-600 dark:text-stone-400 leading-relaxed border-t border-stone-50 dark:border-stone-800 pt-4">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="text-center pt-8">
        <p className="text-stone-500 dark:text-stone-400 mb-4">Still have questions?</p>
        <button className="text-amber-600 font-bold hover:underline">Contact our support team</button>
      </div>
    </div>
  );
};
