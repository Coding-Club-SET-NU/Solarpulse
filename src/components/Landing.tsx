import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Shield, Leaf, Zap, ArrowRight, Maximize, LayoutGrid, DollarSign, Star, CheckCircle } from 'lucide-react';

interface LandingProps {
  onStartCalculator: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onStartCalculator }) => {
  const [area, setArea] = useState<number>(50);
  const [panelWattage, setPanelWattage] = useState<number>(400);
  
  const PANEL_AREA = 1.75; 
  const panelCount = Math.floor(area / PANEL_AREA);
  const estimatedKw = (panelCount * panelWattage) / 1000;

  const steps = [
    { title: 'Enter Location', desc: 'We use local solar irradiance data for accuracy.' },
    { title: 'Define System', desc: 'Specify your roof size and panel preferences.' },
    { title: 'Get Analysis', desc: 'Receive a detailed production and ROI report.' },
    { title: 'Save & Share', desc: 'Keep your projects and share them with installers.' }
  ];

  const testimonials = [
    { name: 'Sarah J.', role: 'Homeowner', text: 'SolarPulse helped me understand exactly what I needed. My bills are down 80%!', rating: 5 },
    { name: 'Mark T.', role: 'Eco-Enthusiast', text: 'The most accurate calculator I\'ve found. The AI advice was spot on.', rating: 5 }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-stone-900 dark:text-white"
          >
            Join the <span className="text-amber-500">Clean Energy</span> Revolution
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-stone-600 dark:text-stone-400 max-w-2xl mx-auto"
          >
            SolarPulse empowers you to take control of your energy future. Save the planet while saving thousands on your utility bills.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button 
              onClick={onStartCalculator}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center mx-auto group"
            >
              Start Free Calculation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 dark:opacity-5">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500 rounded-full blur-[120px]"></div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: DollarSign, title: "Energy Freedom", desc: "Break free from rising utility rates and achieve true energy independence." },
          { icon: Leaf, title: "Planet First", desc: "Directly combat climate change by reducing your household carbon footprint." },
          { icon: Shield, title: "Reliable Power", desc: "Secure your home with sustainable energy that works for you, day and night." },
          { icon: Zap, title: "Smart Investment", desc: "Increase your property value while enjoying immediate monthly savings." }
        ].map((benefit, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-all"
          >
            <div className="bg-amber-50 dark:bg-amber-900/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <benefit.icon className="h-6 w-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-stone-900 dark:text-white">{benefit.title}</h3>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed">{benefit.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* How it Works */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">How It Works</h2>
          <p className="text-stone-600 dark:text-stone-400">Four simple steps to energy independence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-100 dark:border-stone-800 h-full">
                <div className="text-4xl font-black text-stone-100 dark:text-stone-800 mb-4">{i + 1}</div>
                <h3 className="text-lg font-bold mb-2 text-stone-900 dark:text-white">{step.title}</h3>
                <p className="text-sm text-stone-500 dark:text-stone-400">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-stone-200 dark:bg-stone-800"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Capacity Calculator Section */}
      <section className="bg-stone-900 dark:bg-black text-white rounded-[40px] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">Space Capacity Calculator</h2>
            <p className="text-stone-400 text-lg">
              Wondering how many panels can fit on your roof or land? Enter your available area to get an instant estimate of your potential solar capacity.
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-400 mb-2 flex items-center">
                  <Maximize className="h-4 w-4 mr-2" />
                  Available Area (m²)
                </label>
                <input 
                  type="range" 
                  min="10" 
                  max="500" 
                  value={area}
                  onChange={(e) => setArea(parseInt(e.target.value))}
                  className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between mt-2 text-2xl font-bold">
                  <span>{area} m²</span>
                  <span className="text-stone-500 text-sm font-normal">{(area * 10.764).toFixed(0)} sq ft</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-400 mb-2 flex items-center">
                  <Zap className="h-4 w-4 mr-2" />
                  Panel Wattage (W)
                </label>
                <select 
                  value={panelWattage}
                  onChange={(e) => setPanelWattage(parseInt(e.target.value))}
                  className="bg-stone-800 border-none rounded-xl px-4 py-3 w-full focus:ring-2 focus:ring-amber-500"
                >
                  <option value={350}>350W (Standard)</option>
                  <option value={400}>400W (High Efficiency)</option>
                  <option value={450}>450W (Premium)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
              <LayoutGrid className="h-10 w-10 text-amber-500 mx-auto mb-4" />
              <p className="text-stone-400 text-sm uppercase tracking-wider font-bold mb-1">Max Panels</p>
              <p className="text-5xl font-bold">{panelCount}</p>
              <p className="text-stone-500 text-xs mt-2">Based on ~1.75m² per panel</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
              <Sun className="h-10 w-10 text-amber-500 mx-auto mb-4" />
              <p className="text-stone-400 text-sm uppercase tracking-wider font-bold mb-1">System Size</p>
              <p className="text-5xl font-bold">{estimatedKw.toFixed(1)}</p>
              <p className="text-stone-500 text-xs mt-2">Kilowatts (kW) Peak Power</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">What Our Users Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white dark:bg-stone-900 p-8 rounded-3xl border border-stone-100 dark:border-stone-800">
              <div className="flex text-amber-500 mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-stone-700 dark:text-stone-300 italic mb-6">"{t.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mr-3">
                  <span className="text-xs font-bold text-stone-500">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-stone-900 dark:text-white text-sm">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center space-y-8 py-10">
        <h2 className="text-3xl font-bold text-stone-900 dark:text-white">Ready for a detailed analysis?</h2>
        <p className="text-stone-600 dark:text-stone-400 max-w-xl mx-auto">
          Our advanced calculator takes into account your location, roof tilt, local electricity prices, and subsidies to give you a complete financial breakdown.
        </p>
        <button 
          onClick={onStartCalculator}
          className="bg-stone-900 dark:bg-white dark:text-stone-900 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-xl"
        >
          Open Solar Calculator
        </button>
      </section>
    </div>
  );
};
