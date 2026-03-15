import { SolarProject, EstimationResults } from '../types';

// Average solar irradiance values (kWh/m²/day) - Simplified global averages
// In a real app, this would come from an API like NASA POWER or PVGIS
const DEFAULT_IRRADIANCE = 4.5; 

export const calculateSolarPotential = (project: SolarProject): EstimationResults => {
  const { system, financials, usage } = project;
  
  // 1. Energy Production
  // Formula: E = A * r * H * PR
  // A = Total solar panel area (m²)
  // r = solar panel yield or efficiency (%)
  // H = Annual average solar radiation on tilted panels (shadings not included)
  // PR = Performance ratio, coefficient for losses (range between 0.5 and 0.9, default value = 0.75)
  
  const performanceRatio = (100 - system.losses) / 100;
  const dailyProduction = system.sizeKw * DEFAULT_IRRADIANCE * performanceRatio;
  const monthlyProduction = dailyProduction * 30.44;
  const annualProduction = dailyProduction * 365;

  // 2. Financial Impact
  const monthlySavings = Math.min(monthlyProduction, usage.monthlyKwh) * financials.electricityPrice;
  const annualSavings = monthlySavings * 12;
  
  const netCost = financials.installationCost - financials.subsidy;
  const paybackPeriod = netCost / annualSavings;
  const lifetime20yrSavings = annualSavings * 20;
  const profit20yr = lifetime20yrSavings - netCost;

  // 3. Environmental Impact
  // CO2 conversion factor: ~0.4 kg CO2 per kWh (global average)
  const co2Avoided = annualProduction * 0.4; 
  const treesPlanted = co2Avoided / 21; // 1 tree absorbs ~21kg CO2/year
  const carsRemoved = co2Avoided / 4600; // 1 car emits ~4600kg CO2/year

  return {
    production: {
      daily: dailyProduction,
      monthly: monthlyProduction,
      annual: annualProduction
    },
    savings: {
      monthly: monthlySavings,
      annual: annualSavings,
      lifetime20yr: lifetime20yrSavings
    },
    environmental: {
      co2Avoided,
      treesPlanted,
      carsRemoved
    },
    roi: {
      paybackPeriod,
      profit20yr
    }
  };
};
