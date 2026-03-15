export interface SolarProject {
  id?: string;
  userId: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  system: {
    sizeKw: number;
    panelCount: number;
    panelWattage: number;
    efficiency: number;
    tilt: number;
    direction: 'North' | 'South' | 'East' | 'West';
    losses: number;
  };
  financials: {
    installationCost: number;
    subsidy: number;
    electricityPrice: number;
  };
  usage: {
    monthlyKwh: number;
    monthlyBill: number;
  };
  createdAt: string;
}

export interface EstimationResults {
  production: {
    daily: number;
    monthly: number;
    annual: number;
  };
  savings: {
    monthly: number;
    annual: number;
    lifetime20yr: number;
  };
  environmental: {
    co2Avoided: number;
    treesPlanted: number;
    carsRemoved: number;
  };
  roi: {
    paybackPeriod: number;
    profit20yr: number;
  };
}
