
import React, { useState } from 'react';
import { SimulationData } from '../types';

interface CalculatorFormProps {
  initialData: SimulationData;
  onCalculate: (data: SimulationData) => void;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ initialData, onCalculate }) => {
  const [formData, setFormData] = useState<SimulationData>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'interestType' || name === 'periodType' ? value : parseFloat(value) || 0
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(formData);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all bg-slate-50 text-slate-800 font-medium";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1 ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Valor Inicial (R$)</label>
        <input
          type="number"
          name="initialValue"
          value={formData.initialValue}
          onChange={handleChange}
          className={inputClass}
          placeholder="Ex: 1000"
          min="0"
        />
      </div>

      <div>
        <label className={labelClass}>Valor Mensal (R$)</label>
        <input
          type="number"
          name="monthlyValue"
          value={formData.monthlyValue}
          onChange={handleChange}
          className={inputClass}
          placeholder="Ex: 500"
          min="0"
        />
      </div>

      <div>
        <label className={labelClass}>Taxa de Juros (%)</label>
        <div className="flex gap-2">
          <input
            type="number"
            name="interestRate"
            value={formData.interestRate}
            onChange={handleChange}
            className={inputClass}
            placeholder="Ex: 10"
            step="0.01"
            min="0"
          />
          <select
            name="interestType"
            value={formData.interestType}
            onChange={handleChange}
            className="px-2 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium text-sm"
          >
            <option value="annual">anual</option>
            <option value="monthly">mensal</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Período</label>
        <div className="flex gap-2">
          <input
            type="number"
            name="period"
            value={formData.period}
            onChange={handleChange}
            className={inputClass}
            placeholder="Ex: 12"
            min="1"
          />
          <select
            name="periodType"
            value={formData.periodType}
            onChange={handleChange}
            className="px-2 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium text-sm"
          >
            <option value="years">anos</option>
            <option value="months">meses</option>
          </select>
        </div>
      </div>

      <div className="pt-4 flex flex-col gap-3">
        <button
          type="submit"
          className="w-full bg-red-800 text-white font-bold py-4 rounded-xl hover:bg-red-900 transition-all shadow-lg hover:shadow-red-800/20 uppercase tracking-widest text-sm"
        >
          Calcular Resultados
        </button>
        <button
          type="button"
          onClick={() => setFormData({
            initialValue: 0,
            monthlyValue: 0,
            interestRate: 0,
            interestType: 'annual',
            period: 0,
            periodType: 'years',
          })}
          className="w-full text-slate-400 text-xs font-semibold hover:text-slate-600 transition-colors uppercase tracking-widest"
        >
          Limpar campos
        </button>
      </div>
    </form>
  );
};

export default CalculatorForm;
