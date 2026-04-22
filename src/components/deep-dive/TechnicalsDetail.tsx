import React from 'react';
import { Stock } from '../../types';
import { Activity, TrendingUp, TrendingDown, Zap, BarChart, Target } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function TechnicalsDetail({ stock }: SubViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Main Chart Placeholder / Visual */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Activity className="text-tertiary w-6 h-6" />
            <h3 className="font-headline font-bold text-xl">Technical Momentum</h3>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded uppercase">Bullish Trend</span>
            <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded uppercase">RSI: 64.2</span>
          </div>
        </div>

        <div className="relative h-64 w-full mb-8">
          <svg className="w-full h-full overflow-visible">
            {/* Grid Lines */}
            <line x1="0" y1="20%" x2="100%" y2="20%" stroke="currentColor" strokeWidth="0.5" className="text-outline-variant/20" />
            <line x1="0" y1="40%" x2="100%" y2="40%" stroke="currentColor" strokeWidth="0.5" className="text-outline-variant/20" />
            <line x1="0" y1="60%" x2="100%" y2="60%" stroke="currentColor" strokeWidth="0.5" className="text-outline-variant/20" />
            <line x1="0" y1="80%" x2="100%" y2="80%" stroke="currentColor" strokeWidth="0.5" className="text-outline-variant/20" />
            
            {/* Price Line */}
            <path
              d="M0 180 L50 160 L100 170 L150 140 L200 150 L250 120 L300 130 L350 100 L400 110 L450 80 L500 90 L550 60 L600 70 L650 40 L700 50 L750 20 L800 30 L850 10 L900 20 L950 5 L1000 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-tertiary"
              vectorEffect="non-scaling-stroke"
            />
            
            {/* EMA 200 */}
            <path
              d="M0 220 L100 210 L200 200 L300 190 L400 180 L500 170 L600 160 L700 150 L800 140 L900 130 L1000 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              className="text-on-surface-variant/40"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="absolute top-[10%] right-[5%] flex flex-col items-end">
            <span className="text-[10px] font-bold text-tertiary uppercase">ATH</span>
            <div className="w-2 h-2 bg-tertiary rounded-full animate-ping"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase">52W High</span>
            <p className="text-lg font-bold">$428.12</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase">52W Low</span>
            <p className="text-lg font-bold">$302.45</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase">Avg Volume</span>
            <p className="text-lg font-bold">24.2M</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase">Beta (1Y)</span>
            <p className="text-lg font-bold">1.12</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Indicators */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <BarChart className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Key Indicators</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-lg">
              <span className="text-xs font-bold">RSI (14)</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">64.2</span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Neutral-Bull</span>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-lg">
              <span className="text-xs font-bold">MACD</span>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-tertiary" />
                <span className="text-sm font-bold text-tertiary">Bullish Crossover</span>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-lg">
              <span className="text-xs font-bold">Bollinger Bands</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">Upper Band Test</span>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-lg">
              <span className="text-xs font-bold">ADX</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">28.4</span>
                <span className="text-[10px] font-bold text-tertiary uppercase">Strong Trend</span>
              </div>
            </div>
          </div>
        </div>

        {/* Support & Resistance */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Target className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Support & Resistance</h3>
          </div>
          <div className="space-y-6">
            <div className="relative pt-4">
              <div className="absolute left-0 top-0 text-[10px] font-bold text-error uppercase">Resistance Zones</div>
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-full h-8 bg-error/5 border-r-4 border-error flex items-center justify-end px-3">
                    <span className="text-xs font-bold text-error">$425 - $430</span>
                  </div>
                  <TrendingDown className="w-4 h-4 text-error shrink-0" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[80%] h-8 bg-error/5 border-r-4 border-error/60 flex items-center justify-end px-3">
                    <span className="text-xs font-bold text-error/60">$410 - $415</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative pt-4">
              <div className="absolute left-0 top-0 text-[10px] font-bold text-tertiary uppercase">Support Zones</div>
              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-[90%] h-8 bg-tertiary/5 border-r-4 border-tertiary flex items-center justify-end px-3">
                    <span className="text-xs font-bold text-tertiary">$385 - $390</span>
                  </div>
                  <TrendingUp className="w-4 h-4 text-tertiary shrink-0" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[60%] h-8 bg-tertiary/5 border-r-4 border-tertiary/60 flex items-center justify-end px-3">
                    <span className="text-xs font-bold text-tertiary/60">$360 - $370</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
