import React from 'react';
import { motion } from 'motion/react';
import { Sun, BarChart3, History, LogOut, User, Moon, Home, HelpCircle, Users, BookOpen, ShoppingBag, CreditCard } from 'lucide-react';
import { auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  setActiveTab, 
  isDarkMode, 
  toggleDarkMode 
}) => {
  const [user] = useAuthState(auth);

  const navItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'benefits', label: 'Benefits', icon: Sun },
    { id: 'blog', label: 'Blog', icon: BookOpen },
    { id: 'store', label: 'Store', icon: ShoppingBag },
    { id: 'checkout', label: 'Checkout', icon: CreditCard },
    { id: 'calculator', label: 'Calculator', icon: BarChart3 },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'about', label: 'About', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors duration-300 flex flex-col pb-20 sm:pb-0">
      {/* Desktop Navigation (Top) */}
      <nav className="hidden sm:block bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('landing')}>
              <Sun className="h-8 w-8 text-amber-500 mr-2" />
              <span className="text-xl font-bold tracking-tight dark:text-white">SolarPulse</span>
            </div>
            
            <div className="flex space-x-8 items-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? 'border-amber-500 text-stone-900 dark:text-white'
                      : 'border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:border-stone-300 dark:hover:border-stone-700'
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-sm text-stone-600 dark:text-stone-400">
                    <User className="h-4 w-4 mr-1" />
                    <span className="hidden md:inline">{user.displayName || user.email}</span>
                  </div>
                  <button
                    onClick={() => auth.signOut()}
                    className="p-2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab('auth')}
                  className="bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Header (Top) */}
      <nav className="sm:hidden bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 sticky top-0 z-50 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('landing')}>
          <Sun className="h-6 w-6 text-amber-500 mr-2" />
          <span className="text-lg font-bold tracking-tight dark:text-white">SolarPulse</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleDarkMode}
            className="p-2 text-stone-500 dark:text-stone-400"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          {!user && (
            <button
              onClick={() => setActiveTab('auth')}
              className="bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Navigation Bar (Bottom) */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 z-50 px-2 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                activeTab === item.id
                  ? 'text-amber-500'
                  : 'text-stone-400 dark:text-stone-500'
              }`}
            >
              <item.icon className="h-5 w-5 mb-1" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <Sun className="h-8 w-8 text-amber-500 mr-2" />
                <span className="text-2xl font-bold tracking-tight dark:text-white">SolarPulse</span>
              </div>
              <p className="text-stone-500 dark:text-stone-400 max-w-sm leading-relaxed">
                Empowering homeowners with accurate data and AI-driven insights to make the switch to clean, renewable energy.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-stone-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Platform</h4>
              <ul className="space-y-4 text-sm text-stone-500 dark:text-stone-400">
                <li><button onClick={() => setActiveTab('calculator')} className="hover:text-amber-500 transition-colors">Calculator</button></li>
                <li><button onClick={() => setActiveTab('benefits')} className="hover:text-amber-500 transition-colors">Benefits</button></li>
                <li><button onClick={() => setActiveTab('faq')} className="hover:text-amber-500 transition-colors">FAQ</button></li>
                <li><button onClick={() => setActiveTab('blog')} className="hover:text-amber-500 transition-colors">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-stone-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm text-stone-500 dark:text-stone-400">
                <li><button onClick={() => setActiveTab('about')} className="hover:text-amber-500 transition-colors">About Us</button></li>
                <li><button className="hover:text-amber-500 transition-colors">Privacy Policy</button></li>
                <li><button className="hover:text-amber-500 transition-colors">Terms of Service</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-100 dark:border-stone-800 text-center text-stone-400 dark:text-stone-500 text-xs">
            <p>© 2026 SolarPulse. All rights reserved. Built for a sustainable future.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
