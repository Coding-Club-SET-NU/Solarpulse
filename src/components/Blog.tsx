import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

export const Blog: React.FC = () => {
  const posts = [
    {
      title: "Solar Energy 101: How Do Solar Panels Work?",
      excerpt: "Learn the basics of photovoltaic technology and how sunlight is converted into electricity for your home.",
      author: "EnergySage",
      date: "March 12, 2026",
      category: "Education",
      image: "https://picsum.photos/seed/solar1/800/600",
      url: "https://www.energysage.com/solar/how-solar-panels-work/"
    },
    {
      title: "Top 10 Benefits of Solar Energy",
      excerpt: "From reducing your carbon footprint to saving thousands on electricity bills, discover why solar is the future.",
      author: "Solar Power World",
      date: "March 8, 2026",
      category: "Benefits",
      image: "https://picsum.photos/seed/solar2/800/600",
      url: "https://www.solarpowerworldonline.com/2023/01/what-are-the-benefits-of-solar-energy/"
    },
    {
      title: "The 2026 Guide to Solar Tax Credits",
      excerpt: "A comprehensive breakdown of the Federal Investment Tax Credit (ITC) and how to claim your 30% savings.",
      author: "SEIA",
      date: "March 1, 2026",
      category: "Policy",
      image: "https://picsum.photos/seed/solar3/800/600",
      url: "https://www.seia.org/initiatives/solar-investment-tax-credit-itc"
    },
    {
      title: "Best Solar Panels of 2026: Expert Reviews",
      excerpt: "We compare the efficiency, warranty, and performance of the top solar panel brands on the market today.",
      author: "Clean Energy Reviews",
      date: "February 25, 2026",
      category: "Reviews",
      image: "https://picsum.photos/seed/solar4/800/600",
      url: "https://www.cleanenergyreviews.info/blog/best-solar-panels-top-efficiency"
    },
    {
      title: "Home Battery Storage: Is It Worth It?",
      excerpt: "Explore the pros and cons of adding a battery backup to your solar system for energy independence.",
      author: "Wood Mackenzie",
      date: "February 18, 2026",
      category: "Storage",
      image: "https://picsum.photos/seed/solar5/800/600",
      url: "https://www.woodmac.com/news/opinion/is-residential-battery-storage-worth-it/"
    }
  ];

  return (
    <div className="py-12 space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl mb-6">
          <BookOpen className="h-6 w-6 text-amber-500" />
        </div>
        <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-6">Solar Insights Blog</h1>
        <p className="text-lg text-stone-600 dark:text-stone-400">
          Expert advice, industry news, and deep dives into the world of renewable energy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white dark:bg-stone-900 rounded-[2rem] border border-stone-100 dark:border-stone-800 overflow-hidden hover:shadow-xl transition-all flex flex-col"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-amber-600 uppercase tracking-wider">
                  {post.category}
                </span>
              </div>
            </div>
            
            <a 
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 flex-grow flex flex-col"
            >
              <div className="flex items-center text-xs text-stone-400 dark:text-stone-500 mb-4 space-x-4">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {post.date}
                </div>
                <div className="flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  {post.author}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-4 group-hover:text-amber-500 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed mb-6 flex-grow">
                {post.excerpt}
              </p>
              
              <div className="flex items-center text-amber-500 font-bold text-sm group/btn">
                Read Article
                <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </div>
            </a>
          </motion.article>
        ))}
      </div>

      <div className="bg-stone-900 dark:bg-stone-800 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
          <p className="text-stone-400 mb-8">Subscribe to our newsletter for the latest solar news and tips delivered straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-stone-800 border-stone-700 rounded-2xl px-6 py-4 flex-grow focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};
