
import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { SimulationSummary } from '../types';
import { formatCurrency } from '../utils';
import { Table, Layout, BarChart2 } from 'lucide-react';

interface ResultsDashboardProps {
  summary: SimulationSummary;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ summary }) => {
  const [activeTab, setActiveTab] = useState<'chart' | 'table'>('chart');

  // Downsample data for the chart if many months (max 100 points)
  const chartData = summary.history.length > 60 
    ? summary.history.filter((_, idx) => idx % Math.ceil(summary.history.length / 60) === 0 || idx === summary.history.length - 1)
    : summary.history;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-800 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-2 -translate-y-2 group-hover:scale-110 transition-transform">
             <Layout size={80} />
           </div>
           <p className="text-red-100 text-sm font-semibold mb-1">Valor Total Final</p>
           <h4 className="text-2xl font-bold">{formatCurrency(summary.finalTotal)}</h4>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
           <p className="text-slate-500 text-sm font-semibold mb-1">Total Investido</p>
           <h4 className="text-2xl font-bold text-slate-800">{formatCurrency(summary.totalInvested)}</h4>
           <div className="mt-2 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
             <div 
               className="bg-slate-400 h-full" 
               style={{ width: `${(summary.totalInvested / summary.finalTotal) * 100}%` }}
             ></div>
           </div>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
           <p className="text-slate-500 text-sm font-semibold mb-1">Total em Juros</p>
           <h4 className="text-2xl font-bold text-red-800">{formatCurrency(summary.totalInterest)}</h4>
           <div className="mt-2 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
             <div 
               className="bg-red-800 h-full" 
               style={{ width: `${(summary.totalInterest / summary.finalTotal) * 100}%` }}
             ></div>
           </div>
        </div>
      </div>

      {/* Main Display Area */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b bg-slate-50/50">
          <div className="flex gap-2 p-1 bg-slate-200 rounded-lg">
            <button 
              onClick={() => setActiveTab('chart')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'chart' ? 'bg-white text-red-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <BarChart2 size={16} /> Gráfico
            </button>
            <button 
              onClick={() => setActiveTab('table')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'table' ? 'bg-white text-red-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Table size={16} /> Tabela
            </button>
          </div>
          <span className="text-xs text-slate-400 font-medium">Projeção Baseada em Juros Compostos</span>
        </div>

        <div className="p-6">
          {activeTab === 'chart' ? (
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#991b1b" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#991b1b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    tick={{fontSize: 12, fill: '#94a3b8'}} 
                    axisLine={false} 
                    tickLine={false} 
                    label={{ value: 'Meses', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#94a3b8' }}
                  />
                  <YAxis 
                    tick={{fontSize: 12, fill: '#94a3b8'}} 
                    axisLine={false} 
                    tickLine={false}
                    tickFormatter={(value) => `R$ ${value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value}`}
                  />
                  <Tooltip 
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="top" height={36}/>
                  <Area 
                    type="monotone" 
                    name="Investido" 
                    dataKey="totalInvested" 
                    stroke="#94a3b8" 
                    fillOpacity={1} 
                    fill="url(#colorInvested)" 
                  />
                  <Area 
                    type="monotone" 
                    name="Acumulado" 
                    dataKey="totalAccumulated" 
                    stroke="#991b1b" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorInterest)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="pb-4 font-bold">Mês</th>
                    <th className="pb-4 font-bold">Juros</th>
                    <th className="pb-4 font-bold">Total Investido</th>
                    <th className="pb-4 font-bold">Total Juros</th>
                    <th className="pb-4 font-bold text-right">Acumulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {summary.history.map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50 transition-colors group">
                      <td className="py-3 font-medium text-slate-700">{row.month}</td>
                      <td className="py-3 text-slate-500">{formatCurrency(row.interest)}</td>
                      <td className="py-3 text-slate-500">{formatCurrency(row.totalInvested)}</td>
                      <td className="py-3 text-slate-500">{formatCurrency(row.totalInterest)}</td>
                      <td className="py-3 font-bold text-red-800 text-right">{formatCurrency(row.totalAccumulated)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
