
import { SimulationData, SimulationSummary, MonthlyResult } from './types';

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const calculateCompoundInterest = (data: SimulationData): SimulationSummary => {
  const { initialValue, monthlyValue, interestRate, interestType, period, periodType } = data;
  
  const totalMonths = periodType === 'years' ? period * 12 : period;
  
  // Convert annual rate to monthly if necessary
  // formula: (1 + i_a) = (1 + i_m)^12  =>  i_m = (1 + i_a)^(1/12) - 1
  const monthlyRate = interestType === 'annual' 
    ? Math.pow(1 + interestRate / 100, 1 / 12) - 1 
    : interestRate / 100;

  const history: MonthlyResult[] = [];
  let currentAccumulated = initialValue;
  let totalInvested = initialValue;
  let totalInterest = 0;

  // Month 0 (Initial state)
  history.push({
    month: 0,
    interest: 0,
    totalInvested: initialValue,
    totalInterest: 0,
    totalAccumulated: initialValue
  });

  for (let m = 1; m <= totalMonths; m++) {
    const interestOfMonth = currentAccumulated * monthlyRate;
    totalInterest += interestOfMonth;
    totalInvested += monthlyValue;
    currentAccumulated = currentAccumulated + interestOfMonth + monthlyValue;

    history.push({
      month: m,
      interest: interestOfMonth,
      totalInvested,
      totalInterest,
      totalAccumulated: currentAccumulated
    });
  }

  return {
    finalTotal: currentAccumulated,
    totalInvested,
    totalInterest,
    history
  };
};
