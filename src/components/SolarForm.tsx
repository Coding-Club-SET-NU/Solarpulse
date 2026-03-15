import React, { useState } from 'react';
import { SolarProject } from '../types';
import { Sun, Zap, DollarSign, MapPin, Info } from 'lucide-react';

interface SolarFormProps {
  onCalculate: (project: SolarProject) => void;
  initialData?: Partial<SolarProject>;
}

export const SolarForm: React.FC<SolarFormProps> = ({ onCalculate, initialData }) => {
  const [formData, setFormData] = useState<Partial<SolarProject>>({
    name: 'My Solar Project',
    location: { address: '', lat: 0, lng: 0 },
    system: {
      sizeKw: 5,
      panelCount: 12,
      panelWattage: 400,
      efficiency: 20,
      tilt: 30,
      direction: 'South',
      losses: 14,
    },
    financials: {
      installationCost: 15000,
      subsidy: 4500,
      electricityPrice: 0.15,
    },
    usage: {
      monthlyKwh: 600,
      monthlyBill: 90,
    },
    ...initialData,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(formData as SolarProject);
  };

  const updateNested = (category: keyof SolarProject, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [category]: {
        ...(prev[category] as any),
        [field]: value,
      },
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* System Details */}
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <div className="flex items-center mb-6 text-amber-600">
            <Sun className="h-5 w-5 mr-2" />
            <h3 className="font-bold text-lg">System Details</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">System Size (kW)</label>
              <input
                type="number"
                value={formData.system?.sizeKw}
                onChange={(e) => updateNested('system', 'sizeKw', parseFloat(e.target.value))}
                className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Panel Count</label>
                <input
                  type="number"
                  value={formData.system?.panelCount}
                  onChange={(e) => updateNested('system', 'panelCount', parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Panel Wattage (W)</label>
                <input
                  type="number"
                  value={formData.system?.panelWattage}
                  onChange={(e) => updateNested('system', 'panelWattage', parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Roof Tilt (°)</label>
                <input
                  type="number"
                  value={formData.system?.tilt}
                  onChange={(e) => updateNested('system', 'tilt', parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Direction</label>
                <select
                  value={formData.system?.direction}
                  onChange={(e) => updateNested('system', 'direction', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option>North</option>
                  <option>South</option>
                  <option>East</option>
                  <option>West</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Financials & Usage */}
        <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <div className="flex items-center mb-6 text-emerald-600">
            <DollarSign className="h-5 w-5 mr-2" />
            <h3 className="font-bold text-lg">Financials & Usage</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Installation Cost ($)</label>
              <input
                type="number"
                value={formData.financials?.installationCost}
                onChange={(e) => updateNested('financials', 'installationCost', parseFloat(e.target.value))}
                className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Subsidy / Tax Credit ($)</label>
              <input
                type="number"
                value={formData.financials?.subsidy}
                onChange={(e) => updateNested('financials', 'subsidy', parseFloat(e.target.value))}
                className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Electricity Price ($/kWh)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.financials?.electricityPrice}
                  onChange={(e) => updateNested('financials', 'electricityPrice', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">Monthly Usage (kWh)</label>
                <input
                  type="number"
                  value={formData.usage?.monthlyKwh}
                  onChange={(e) => updateNested('usage', 'monthlyKwh', parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="bg-stone-900 dark:bg-white dark:text-stone-900 text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-stone-800 dark:hover:bg-stone-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          Calculate Solar Potential
        </button>
      </div>
    </form>
  );
};
