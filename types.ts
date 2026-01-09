
export interface TravelActivity {
  time: string;
  activity: string;
  location: string;
  description: string;
  cost: {
    amount: number;
    currency: string;
    isEstimate: boolean;
  };
  transport: {
    mode: 'Metro' | 'Bus' | 'Taxi' | 'Walking';
    duration: string;
    note: string;
    cost: number;
  };
}

export interface TravelDay {
  day: number;
  theme: string;
  activities: TravelActivity[];
}

export interface BudgetSummary {
  totalTransport: number;
  totalActivities: number;
  estimatedFood: number;
  grandTotal: number;
  currency: string;
}

export interface Itinerary {
  destination: string;
  totalDays: number;
  overview: string;
  days: TravelDay[];
  budgetSummary: BudgetSummary;
  sources: { uri: string; title: string }[];
}

export type AgentState = 'idle' | 'searching' | 'localizing' | 'budgeting' | 'optimizing' | 'compiling' | 'error';
