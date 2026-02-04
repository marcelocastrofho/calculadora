
import React from 'react';
import { 
  CheckCircle, 
  ArrowRight, 
  HelpCircle, 
  Target, 
  TrendingUp,
  BrainCircuit,
  Zap
} from 'lucide-react';

const InfoSection: React.FC = () => {
  return (
    <div className="space-y-16 py-8">
      {/* Step by Step */}
      <section id="how-to" className="space-y-8">
        <div className="text-center">
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Guia Rápido de Utilização</h3>
          <p className="text-slate-500">Aprenda a configurar sua simulação em 5 passos simples.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: 1, title: 'Investimento Inicial', desc: 'Informe o montante que você já possui hoje.' },
            { step: 2, title: 'Aporte Mensal', desc: 'Quanto você pretende poupar todos os meses?' },
            { step: 3, title: 'Rendimento', desc: 'Defina a taxa de juros esperada (ex: CDB, Selic).' },
            { step: 4, title: 'Prazo', desc: 'Por quanto tempo você manterá o investimento?' },
            { step: 5, title: 'Analise', desc: 'Clique em calcular e veja a mágica do tempo acontecer.' }
          ].map((item) => (
            <div key={item.step} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative group hover:border-red-800/20 transition-all">
              <div className="bg-slate-50 text-slate-300 w-10 h-10 rounded-full flex items-center justify-center font-black text-xl mb-4 group-hover:bg-red-50 group-hover:text-red-800 transition-colors">
                {item.step}
              </div>
              <h4 className="font-bold text-slate-800 mb-2 leading-tight">{item.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formula & Explanation */}
      <section id="formula" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-slate-900">Entendendo a Matemática por Trás</h3>
          <p className="text-slate-600 leading-relaxed">
            Diferente dos juros simples, onde o rendimento é calculado apenas sobre o capital original, 
            os juros compostos agem sobre o montante acumulado. Isso gera um efeito de <strong>crescimento exponencial</strong>.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 bg-red-50 p-2 rounded-lg"><BrainCircuit className="text-red-800" /></div>
              <div>
                <h5 className="font-bold text-slate-800">A Fórmula Clássica</h5>
                <div className="bg-slate-100 p-4 rounded-xl font-mono text-xl my-2 border-l-4 border-red-800 text-center">
                  M = C (1 + i)<sup>t</sup>
                </div>
                <p className="text-xs text-slate-400">Onde: M = Montante; C = Capital; i = Taxa; t = Tempo</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 bg-blue-50 p-4 rounded-xl border border-blue-100 italic">
              "Juros compostos são a oitava maravilha do mundo. Aquele que entende, ganha; aquele que não entende, paga." 
              <span className="block mt-1 font-bold text-slate-400">— Albert Einstein</span>
            </p>
          </div>
        </div>
        <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-red-800 rounded-full opacity-10 blur-3xl"></div>
          <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="text-yellow-400" /> Por que usar?
          </h4>
          <ul className="space-y-5">
            <li className="flex gap-4">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <div>
                <span className="block font-bold">Planejamento de Aposentadoria</span>
                <span className="text-sm text-slate-400">Veja quanto precisa investir para parar de trabalhar.</span>
              </div>
            </li>
            <li className="flex gap-4">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <div>
                <span className="block font-bold">Avaliação de Empréstimos</span>
                <span className="text-sm text-slate-400">Entenda o custo real de financiamentos bancários.</span>
              </div>
            </li>
            <li className="flex gap-4">
              <CheckCircle className="text-emerald-400 flex-shrink-0" />
              <div>
                <span className="block font-bold">Educação Financeira</span>
                <span className="text-sm text-slate-400">Compare o rendimento de diferentes ativos de mercado.</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Comparison Simple vs Compound */}
      <section id="comparison" className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold text-slate-900">Juros Simples vs. Compostos</h3>
            <p className="text-sm text-slate-500">
              No curto prazo a diferença pode parecer pequena, mas em 30 anos o resultado é brutal.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-slate-300 rounded"></div>
                <span className="text-sm font-semibold">Simples: Crescimento Linear</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-red-800 rounded"></div>
                <span className="text-sm font-semibold">Compostos: Crescimento em Curva</span>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-slate-50 p-6 rounded-2xl">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Exemplo: R$ 5.000 a 1% ao mês</h4>
            <div className="space-y-4">
              {[
                { time: '1 Ano', simple: 'R$ 5.600', comp: 'R$ 5.634' },
                { time: '10 Anos', simple: 'R$ 11.000', comp: 'R$ 16.501' },
                { time: '30 Anos', simple: 'R$ 23.000', comp: 'R$ 179.748' },
              ].map((row) => (
                <div key={row.time} className="grid grid-cols-3 gap-2 items-center py-2 border-b border-slate-200 last:border-0">
                  <span className="text-sm font-bold text-slate-700">{row.time}</span>
                  <span className="text-xs text-slate-400">{row.simple}</span>
                  <span className="text-sm font-black text-red-800 text-right">{row.comp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InfoSection;
