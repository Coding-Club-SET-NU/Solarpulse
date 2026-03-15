import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

export const Blog: React.FC = () => {
  const posts = [
    {
      title: "The Future of Residential Solar: What to Expect in 2026",
      excerpt: "From higher efficiency panels to integrated home energy management systems, the landscape of home solar is evolving rapidly.",
      author: "Dr. Elena Vance",
      date: "March 10, 2026",
      category: "Technology",
      image: "https://picsum.photos/seed/solar1/800/600"
    },
    {
      title: "How Solar Energy Can Increase Your Home's Market Value",
      excerpt: "Studies show that homes with solar installations sell for more and faster than those without. Learn the financial benefits beyond just energy savings.",
      author: "James Miller",
      date: "March 5, 2026",
      category: "Finance",
      image: "https://picsum.photos/seed/solar2/800/600"
    },
    {
      title: "Breaking Down the Federal Solar Tax Credit (ITC)",
      excerpt: "Everything you need to know about the 30% federal tax credit and how it can significantly reduce your upfront solar costs.",
      author: "Sarah Thompson",
      date: "February 28, 2026",
      category: "Policy",
      image: "https://picsum.photos/seed/solar3/800/600"
    },
    {
      title: "Solar vs. Grid: A Cost Comparison Over 25 Years",
      excerpt: "We run the numbers on long-term energy costs. See why solar is the clear winner for long-term financial stability.",
      author: "Michael Chen",
      date: "February 20, 2026",
      category: "Analysis",
      image: "https://picsum.photos/seed/solar4/800/600"
    },
    {
      title: "The Environmental Impact of Switching to Solar",
      excerpt: "How much CO2 are you actually saving? We look at the real-world environmental benefits of a standard 6kW residential system.",
      author: "Dr. Elena Vance",
      date: "February 15, 2026",
      category: "Environment",
      image: "https://picsum.photos/seed/solar5/800/600"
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
            
            <div className="p-8 flex-grow flex flex-col">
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
              
              <button className="flex items-center text-amber-500 font-bold text-sm group/btn">
                Read Article
                <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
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
