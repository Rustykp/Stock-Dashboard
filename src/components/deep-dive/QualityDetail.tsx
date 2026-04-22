import React from 'react';
import { Stock } from '../../types';
import { ShieldCheck, TrendingUp, Award, Target, Zap, AlertTriangle } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function QualityDetail({ stock }: SubViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-tertiary w-6 h-6" />
            <h3 className="font-headline font-bold text-lg">Moat Strength</h3>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
            {stock.name} exhibits a "Wide Moat" rating driven by high switching costs and intangible assets (IP/Brand).
          </p>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Switching Costs</span>
              <span className="font-bold text-tertiary">CRITICAL</span>
            </div>
            <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div className="bg-tertiary h-full w-[95%]"></div>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Network Effect</span>
              <span className="font-bold text-tertiary">STRONG</span>
            </div>
            <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
              <div className="bg-tertiary h-full w-[80%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-tertiary w-6 h-6" />
            <h3 className="font-headline font-bold text-lg">Profitability Trends</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-end h-24 gap-2">
              {[42, 45, 48, 52, 58].map((h, i) => (
                <div key={i} className="flex-1 bg-tertiary/20 rounded-t-sm relative group">
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold bg-on-surface text-surface px-1 rounded">
                    {h}%
                  </div>
                  <div className="bg-tertiary w-full rounded-t-sm transition-all duration-700" style={{ height: `${h}%` }}></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
              <span>FY20</span>
              <span>FY21</span>
              <span>FY22</span>
              <span>FY23</span>
              <span>FY24 (E)</span>
            </div>
            <p className="text-xs text-on-surface-variant italic">Operating Margin expansion of 1600bps over 5 years.</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-tertiary w-6 h-6" />
            <h3 className="font-headline font-bold text-lg">Capital Efficiency</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-3 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">ROE</span>
              <p className="text-xl font-extrabold font-headline">38.4%</p>
            </div>
            <div className="bg-surface-container-low p-3 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">ROIC</span>
              <p className="text-xl font-extrabold font-headline">29.2%</p>
            </div>
            <div className="bg-surface-container-low p-3 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">Asset Turnover</span>
              <p className="text-xl font-extrabold font-headline">0.82x</p>
            </div>
            <div className="bg-surface-container-low p-3 rounded-lg">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">F-Score</span>
              <p className="text-xl font-extrabold font-headline text-tertiary">8/9</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <h3 className="font-headline font-bold text-xl mb-6 flex items-center gap-2">
          <Target className="text-tertiary w-6 h-6" />
          Competitive Positioning Matrix
        </h3>
        <div className="relative h-80 border-l-2 border-b-2 border-outline-variant/30 ml-8 mb-8">
          <div className="absolute -left-10 top-1/2 -rotate-90 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Market Share</div>
          <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Innovation Velocity</div>
          
          {/* Grid Lines */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-outline-variant/10"></div>
            <div className="border-b border-outline-variant/10"></div>
            <div className="border-r border-outline-variant/10"></div>
            <div></div>
          </div>

          {/* Competitors */}
          <div className="absolute top-[15%] right-[15%] group cursor-help">
            <div className="w-12 h-12 bg-tertiary rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-tertiary/40 ring-4 ring-tertiary/20">
              {stock.ticker}
            </div>
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20">
              Dominant Leader
            </div>
          </div>

          <div className="absolute top-[40%] left-[30%] w-8 h-8 bg-surface-container-highest rounded-full flex items-center justify-center text-[10px] font-bold text-on-surface-variant border border-outline-variant">
            CMP1
          </div>
          <div className="absolute bottom-[20%] left-[60%] w-8 h-8 bg-surface-container-highest rounded-full flex items-center justify-center text-[10px] font-bold text-on-surface-variant border border-outline-variant">
            CMP2
          </div>
          <div className="absolute top-[60%] right-[40%] w-8 h-8 bg-surface-container-highest rounded-full flex items-center justify-center text-[10px] font-bold text-on-surface-variant border border-outline-variant">
            CMP3
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 mt-12">
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Zap className="text-tertiary w-4 h-4" />
              Quality Catalysts
            </h4>
            <ul className="space-y-2">
              <li className="text-xs text-on-surface-variant flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-tertiary rounded-full mt-1 shrink-0"></span>
                Integration of GenAI into core product suite driving ARPU expansion.
              </li>
              <li className="text-xs text-on-surface-variant flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-tertiary rounded-full mt-1 shrink-0"></span>
                Cloud infrastructure scale reaching critical mass for margin leverage.
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="text-error w-4 h-4" />
              Quality Risks
            </h4>
            <ul className="space-y-2">
              <li className="text-xs text-on-surface-variant flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-error rounded-full mt-1 shrink-0"></span>
                Regulatory scrutiny on app store fees and ecosystem lock-in.
              </li>
              <li className="text-xs text-on-surface-variant flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-error rounded-full mt-1 shrink-0"></span>
                Talent war in specialized AI engineering driving up SBC expenses.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
