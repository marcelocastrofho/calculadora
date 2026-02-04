
import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  PieChart as PieChartIcon, 
  Info, 
  CheckCircle, 
  ArrowRight,
  HelpCircle,
  BarChart as BarChartIcon
} from 'lucide-react';
import { SimulationData, SimulationSummary } from './types';
import { calculateCompoundInterest, formatCurrency } from './utils';
import ResultsDashboard from './components/ResultsDashboard';
import CalculatorForm from './components/CalculatorForm';
import InfoSection from './components/InfoSection';

const App: React.FC = () => {
  const [formData, setFormData] = useState<SimulationData>({
    initialValue: 1000,
    monthlyValue: 100,
    interestRate: 10,
    interestType: 'annual',
    period: 5,
    periodType: 'years',
  });

  const [simulationResult, setSimulationResult] = useState<SimulationSummary | null>(null);

  const handleCalculate = (data: SimulationData) => {
    const result = calculateCompoundInterest(data);
    setSimulationResult(result);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-800 p-2 rounded-lg">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              Invest<span className="text-red-800">Certo</span>
            </h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#how-to" className="hover:text-red-800 transition-colors">Como usar</a>
            <a href="#formula" className="hover:text-red-800 transition-colors">A Fórmula</a>
            <a href="#comparison" className="hover:text-red-800 transition-colors">Comparativo</a>
          </nav>
          <button className="bg-red-800 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-900 transition-all shadow-md">
            Começar Agora
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full space-y-12">
        {/* Intro Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Descubra o Poder dos <span className="text-red-800">Juros Compostos</span>
          </h2>
          <p className="text-lg text-slate-600">
            Simule o crescimento do seu dinheiro ao longo do tempo. Nossa ferramenta ajuda você a planejar seu futuro financeiro com precisão.
          </p>
        </section>

        {/* Calculator Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
            <div className="flex items-center gap-2 mb-6 border-b pb-4">
              <Calculator className="text-red-800 w-5 h-5" />
              <h3 className="font-bold text-lg text-slate-800 uppercase tracking-wider">Parâmetros</h3>
            </div>
            <CalculatorForm initialData={formData} onCalculate={handleCalculate} />
          </div>

          <div id="results" className="lg:col-span-8">
            {simulationResult ? (
              <ResultsDashboard summary={simulationResult} />
            ) : (
              <div className="bg-white h-full min-h-[400px] flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 p-12 text-center">
                <BarChartIcon className="w-16 h-16 mb-4 opacity-20" />
                <h4 className="text-xl font-semibold">Aguardando Simulação</h4>
                <p className="max-w-xs mt-2">Preencha os dados ao lado e clique em calcular para visualizar os resultados detalhados.</p>
              </div>
            )}
          </div>
        </div>

        {/* Educational Content */}
        <InfoSection />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4 mt-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-red-800 p-2 rounded-lg">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                InvestCerto
              </h1>
            </div>
            <p className="text-sm leading-relaxed">
              Transformando cálculos complexos em decisões simples para o seu futuro. 
              Sua jornada rumo à independência financeira começa aqui.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Início</a></li>
              <li><a href="#how-to" className="hover:text-white">Como usar</a></li>
              <li><a href="#formula" className="hover:text-white">Entenda a Fórmula</a></li>
              <li><a href="#" className="hover:text-white">Blog Financeiro</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Disclaimer</h4>
            <p className="text-xs leading-relaxed italic opacity-70">
              Esta calculadora é uma ferramenta educacional. Resultados passados não garantem lucros futuros. 
              Sempre consulte um assessor financeiro certificado antes de investir.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs opacity-50">
          © {new Date().getFullYear()} InvestCerto Simuladores. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;
