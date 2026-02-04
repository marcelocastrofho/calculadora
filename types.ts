
export interface SimulationData {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  interestType: 'monthly' | 'annual';
  period: number;
  periodType: 'months' | 'years';
}

export interface MonthlyResult {
  month: number;
  interest: number;
  totalInvested: number;
  totalInterest: number;
  totalAccumulated: number;
}

export interface SimulationSummary {
  finalTotal: number;
  totalInvested: number;
  totalInterest: number;
  history: MonthlyResult[];
}
