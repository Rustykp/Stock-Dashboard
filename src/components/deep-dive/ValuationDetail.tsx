import React, { useState, useMemo } from 'react';
import { Stock } from '../../types';
import { Calculator, BarChart3, PieChart, Layers, SlidersHorizontal, RotateCcw, Save, Info, TrendingUp, ArrowRight } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
  initialAdjust?: boolean;
}

export default function ValuationDetail({ stock, initialAdjust = false }: SubViewProps) {
  const [isAdjusting, setIsAdjusting] = useState(initialAdjust);
  
  // DCF Inputs
  const [inputs, setInputs] = useState({
    wacc: 8.4,
    terminalGrowth: 3.5,
    revenueGrowth: 12.0,
    operatingMargin: 42.0,
    taxRate: 21.0
  });

  // Simple reactive Fair Value calculation (simulated)
  const calculatedFV = useMemo(() => {
    // Base FV is 924.18 at 8.4% WACC and 3.5% g
    // Let's create a delta based on inputs
    const waccDelta = (8.4 - inputs.wacc) * 100; // lower wacc = higher value
    const gDelta = (inputs.terminalGrowth - 3.5) * 80; // higher g = higher value
    const revDelta = (inputs.revenueGrowth - 12.0) * 15;
    const marginDelta = (inputs.operatingMargin - 42.0) * 20;
    
    return Math.max(100, 924.18 + waccDelta + gDelta + revDelta + marginDelta).toFixed(2);
  }, [inputs]);

  const upside = useMemo(() => {
    const fv = parseFloat(calculatedFV);
    const current = stock.cmp;
    return (((fv - current) / current) * 100).toFixed(1);
  }, [calculatedFV, stock.cmp]);

  const resetInputs = () => {
    setInputs({
      wacc: 8.4,
      terminalGrowth: 3.5,
      revenueGrowth: 12.0,
      operatingMargin: 42.0,
      taxRate: 21.0
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* DCF Header & Summary */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 flex gap-2">
          <button 
            onClick={() => setIsAdjusting(!isAdjusting)}
            className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold transition-all ${
              isAdjusting 
                ? 'bg-tertiary text-white shadow-lg shadow-tertiary/20' 
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {isAdjusting ? 'Close Modeler' : 'Adjust Inputs'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center">
              <Calculator className="text-tertiary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-2xl tracking-tight">Intrinsic Valuation</h3>
              <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Discounted Cash Flow Model v4.2</p>
            </div>
          </div>
          
          <div className="flex items-center gap-12">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Calculated Fair Value</span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold font-headline text-tertiary">${calculatedFV}</span>
                <span className={`text-sm font-bold ${parseFloat(upside) >= 0 ? 'text-tertiary' : 'text-error'}`}>
                  {parseFloat(upside) >= 0 ? '+' : ''}{upside}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {isAdjusting && (
          <div className="mt-8 pt-8 border-t border-outline-variant/10 animate-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* WACC Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
                    WACC (%) <Info className="w-3 h-3 text-outline" />
                  </label>
                  <span className="text-sm font-bold text-tertiary">{inputs.wacc}%</span>
                </div>
                <input 
                  type="range" min="5" max="15" step="0.1" 
                  value={inputs.wacc} 
                  onChange={(e) => setInputs({...inputs, wacc: parseFloat(e.target.value)})}
                  className="w-full h-1.5 bg-surface-container rounded-full appearance-none cursor-pointer accent-tertiary"
                />
                <div className="flex justify-between text-[10px] text-outline font-medium">
                  <span>5.0%</span>
                  <span>15.0%</span>
                </div>
              </div>

              {/* Terminal Growth Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
                    Terminal Growth (%) <Info className="w-3 h-3 text-outline" />
                  </label>
                  <span className="text-sm font-bold text-tertiary">{inputs.terminalGrowth}%</span>
                </div>
                <input 
                  type="range" min="1" max="6" step="0.1" 
                  value={inputs.terminalGrowth} 
                  onChange={(e) => setInputs({...inputs, terminalGrowth: parseFloat(e.target.value)})}
                  className="w-full h-1.5 bg-surface-container rounded-full appearance-none cursor-pointer accent-tertiary"
                />
                <div className="flex justify-between text-[10px] text-outline font-medium">
                  <span>1.0%</span>
                  <span>6.0%</span>
                </div>
              </div>

              {/* Revenue Growth Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
                    Rev. Growth (5Y) <Info className="w-3 h-3 text-outline" />
                  </label>
                  <button 
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('navigate-subview', { detail: 'growth-drivers' }));
                    }}
                    className="text-[10px] font-bold text-tertiary hover:underline flex items-center gap-1"
                  >
                    Drill Down <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-tertiary">{inputs.revenueGrowth}%</span>
                </div>
                <input 
                  type="range" min="0" max="40" step="0.5" 
                  value={inputs.revenueGrowth} 
                  onChange={(e) => setInputs({...inputs, revenueGrowth: parseFloat(e.target.value)})}
                  className="w-full h-1.5 bg-surface-container rounded-full appearance-none cursor-pointer accent-tertiary"
                />
                <div className="flex justify-between text-[10px] text-outline font-medium">
                  <span>0%</span>
                  <span>40%</span>
                </div>
              </div>

              {/* Operating Margin Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface flex items-center gap-2">
                    Target Op. Margin (%) <Info className="w-3 h-3 text-outline" />
                  </label>
                  <span className="text-sm font-bold text-tertiary">{inputs.operatingMargin}%</span>
                </div>
                <input 
                  type="range" min="10" max="60" step="0.5" 
                  value={inputs.operatingMargin} 
                  onChange={(e) => setInputs({...inputs, operatingMargin: parseFloat(e.target.value)})}
                  className="w-full h-1.5 bg-surface-container rounded-full appearance-none cursor-pointer accent-tertiary"
                />
                <div className="flex justify-between text-[10px] text-outline font-medium">
                  <span>10%</span>
                  <span>60%</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button 
                onClick={resetInputs}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Base
              </button>
              <button 
                onClick={() => setIsAdjusting(false)}
                className="flex items-center gap-2 px-6 py-2 bg-primary text-white text-xs font-bold rounded-sm shadow-lg shadow-primary/20"
              >
                <Save className="w-3.5 h-3.5" />
                Apply Assumptions
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DCF Sensitivity Matrix */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Sensitivity Analysis Matrix</h3>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-center border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase border-r border-outline-variant/10">WACC \ g</th>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase">{(inputs.terminalGrowth - 1).toFixed(1)}%</th>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase">{(inputs.terminalGrowth - 0.5).toFixed(1)}%</th>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container-low rounded-t-lg">{inputs.terminalGrowth.toFixed(1)}% (Base)</th>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase">{(inputs.terminalGrowth + 0.5).toFixed(1)}%</th>
                <th className="p-2 text-[10px] font-bold text-on-surface-variant uppercase">{(inputs.terminalGrowth + 1).toFixed(1)}%</th>
              </tr>
            </thead>
            <tbody className="text-xs font-medium">
              {[inputs.wacc - 1, inputs.wacc, inputs.wacc + 1].map((w, rowIdx) => (
                <tr key={w}>
                  <td className={`p-3 font-bold border-r border-outline-variant/10 ${rowIdx === 1 ? 'bg-surface-container-low rounded-l-lg' : ''}`}>
                    {w.toFixed(1)}% {rowIdx === 1 ? '(Base)' : ''}
                  </td>
                  {[inputs.terminalGrowth - 1, inputs.terminalGrowth - 0.5, inputs.terminalGrowth, inputs.terminalGrowth + 0.5, inputs.terminalGrowth + 1].map((g, colIdx) => {
                    // Simulated sensitivity value
                    const base = parseFloat(calculatedFV);
                    const val = base * (1 + (inputs.terminalGrowth - g) * -0.05 + (inputs.wacc - w) * 0.08);
                    const isCenter = rowIdx === 1 && colIdx === 2;
                    
                    return (
                      <td 
                        key={g} 
                        className={`p-3 ${isCenter ? 'bg-tertiary text-white font-bold rounded shadow-lg shadow-tertiary/30' : 'text-on-surface-variant'} ${colIdx === 2 && rowIdx !== 1 ? 'bg-surface-container-low' : ''}`}
                      >
                        ${val.toFixed(0)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peer Multiples */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Peer Multiples Comparison</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: stock.ticker, pe: '38.2x', ev: '34.1x', ps: '12.4x', active: true },
              { name: 'AAPL', pe: '28.4x', ev: '26.2x', ps: '7.8x' },
              { name: 'GOOGL', pe: '24.1x', ev: '21.8x', ps: '6.2x' },
              { name: 'AMZN', pe: '42.6x', ev: '18.4x', ps: '3.1x' },
            ].map((peer) => (
              <div key={peer.name} className={`flex items-center justify-between p-3 rounded-lg ${peer.active ? 'bg-tertiary/5 ring-1 ring-tertiary/20' : 'bg-surface-container-low'}`}>
                <span className={`text-sm font-bold ${peer.active ? 'text-tertiary' : ''}`}>{peer.name}</span>
                <div className="flex gap-6 text-xs font-medium">
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-on-surface-variant uppercase font-bold">P/E</span>
                    <span>{peer.pe}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-on-surface-variant uppercase font-bold">EV/EBITDA</span>
                    <span>{peer.ev}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-on-surface-variant uppercase font-bold">P/S</span>
                    <span>{peer.ps}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Valuation Bands */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <PieChart className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Historical P/E Bands (5Y)</h3>
          </div>
          <div className="relative h-48 flex items-end gap-2 mb-4">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-outline-variant/10 w-full h-0"></div>
              <div className="border-t border-outline-variant/10 w-full h-0"></div>
              <div className="border-t border-outline-variant/10 w-full h-0"></div>
            </div>
            {[25, 28, 32, 45, 38, 35, 42, 38].map((h, i) => (
              <div key={i} className="flex-1 bg-surface-container-high rounded-t-sm relative group">
                <div className="bg-tertiary/40 w-full rounded-t-sm transition-all duration-500" style={{ height: `${h * 2}%` }}></div>
                {i === 4 && <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-[10px] font-bold text-tertiary">CURRENT</div>}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
            <span>2019</span>
            <span>2024</span>
          </div>
        </div>
      </div>

      {/* Valuation Components */}
      <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Layers className="text-tertiary w-5 h-5" />
          <h3 className="font-headline font-bold text-lg">Sum-of-the-Parts (SOTP)</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-8 bg-tertiary rounded-sm flex items-center px-4 text-white text-xs font-bold shadow-sm">
              Core Software Business (72%)
            </div>
            <span className="text-sm font-bold">${(parseFloat(calculatedFV) * 0.72).toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-[0.4] h-8 bg-tertiary/60 rounded-sm flex items-center px-4 text-white text-xs font-bold shadow-sm">
              Cloud Infrastructure (18%)
            </div>
            <span className="text-sm font-bold">${(parseFloat(calculatedFV) * 0.18).toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-[0.2] h-8 bg-tertiary/30 rounded-sm flex items-center px-4 text-on-surface text-xs font-bold shadow-sm">
              Other / Cash (10%)
            </div>
            <span className="text-sm font-bold">${(parseFloat(calculatedFV) * 0.1).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
