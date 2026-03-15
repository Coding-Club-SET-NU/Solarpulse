import React from 'react';
import { EstimationResults, SolarProject } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { Zap, DollarSign, Leaf, TrendingUp, Calendar, Clock } from 'lucide-react';

interface DashboardProps {
  results: EstimationResults;
  project: SolarProject;
}

export const Dashboard: React.FC<DashboardProps> = ({ results, project }) => {
  const savingsData = Array.from({ length: 21 }, (_, i) => ({
    year: i,
    savings: i * results.savings.annual - (i === 0 ? project.financials.installationCost - project.financials.subsidy : 0),
    cumulative: i * results.savings.annual
  }));

  const productionData = [
    { name: 'Jan', value: results.production.monthly * 0.8 },
    { name: 'Feb', value: results.production.monthly * 0.9 },
    { name: 'Mar', value: results.production.monthly * 1.1 },
    { name: 'Apr', value: results.production.monthly * 1.2 },
    { name: 'May', value: results.production.monthly * 1.3 },
    { name: 'Jun', value: results.production.monthly * 1.4 },
    { name: 'Jul', value: results.production.monthly * 1.4 },
    { name: 'Aug', value: results.production.monthly * 1.3 },
    { name: 'Sep', value: results.production.monthly * 1.1 },
    { name: 'Oct', value: results.production.monthly * 0.9 },
    { name: 'Nov', value: results.production.monthly * 0.8 },
    { name: 'Dec', value: results.production.monthly * 0.7 },
  ];

  const stats = [
    { label: 'Annual Production', value: `${results.production.annual.toLocaleString()} kWh`, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Annual Savings', value: `$${results.savings.annual.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'CO₂ Avoided', value: `${(results.environmental.co2Avoided / 1000).toFixed(1)} Tons`, icon: Leaf, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Payback Period', value: `${results.roi.paybackPeriod.toFixed(1)} Years`, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
            <div className={`${stat.bg} dark:bg-opacity-10 w-10 h-10 rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <p className="text-sm text-stone-500 dark:text-stone-400 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-stone-900 dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Production Chart */}
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center dark:text-white">
            <Calendar className="h-5 w-5 mr-2 text-amber-500" />
            Estimated Monthly Production
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" className="dark:stroke-stone-800" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                <Tooltip 
                  cursor={{ fill: '#fff7ed', opacity: 0.1 }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    backgroundColor: '#1c1917',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROI Chart */}
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center dark:text-white">
            <TrendingUp className="h-5 w-5 mr-2 text-emerald-500" />
            20-Year Financial Projection
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={savingsData}>
                <defs>
                  <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" className="dark:stroke-stone-800" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#78716c' }} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    backgroundColor: '#1c1917',
                    color: '#fff'
                  }}
                />
                <Area type="monotone" dataKey="savings" stroke="#10b981" fillOpacity={1} fill="url(#colorSavings)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Environmental Impact Details */}
      <div className="bg-stone-900 dark:bg-black text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-8">Environmental Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <Leaf className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-stone-400 text-sm uppercase tracking-wider font-semibold">Trees Planted</p>
                <p className="text-3xl font-bold">{Math.round(results.environmental.treesPlanted)}</p>
                <p className="text-stone-500 text-xs mt-1">Equivalent absorption per year</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <Zap className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <p className="text-stone-400 text-sm uppercase tracking-wider font-semibold">CO₂ Avoided</p>
                <p className="text-3xl font-bold">{(results.environmental.co2Avoided / 1000).toFixed(1)}t</p>
                <p className="text-stone-500 text-xs mt-1">Metric tons of carbon dioxide</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-white/10 p-3 rounded-xl">
                <TrendingUp className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <p className="text-stone-400 text-sm uppercase tracking-wider font-semibold">Cars Off Road</p>
                <p className="text-3xl font-bold">{results.environmental.carsRemoved.toFixed(1)}</p>
                <p className="text-stone-500 text-xs mt-1">Equivalent passenger vehicles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
