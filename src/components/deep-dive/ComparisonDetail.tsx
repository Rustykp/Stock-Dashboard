import React, { useState } from 'react';
import { Stock } from '../../types';
import { MOCK_STOCKS } from '../../constants';
import { Plus, X, ArrowRightLeft, TrendingUp, BarChart2, ShieldCheck, Zap, Info, ChevronRight, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SubViewProps {
  stock: Stock;
}

export default function ComparisonDetail({ stock }: SubViewProps) {
  const [selectedTickers, setSelectedTickers] = useState<string[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);

  const availableStocks = MOCK_STOCKS.filter(s => s.ticker !== stock.ticker);
  const comparisonStocks = MOCK_STOCKS.filter(s => selectedTickers.includes(s.ticker));
  const allStocks = [stock, ...comparisonStocks];

  const suggestedPeers = availableStocks.filter(s => s.sector === stock.sector);

  const toggleTicker = (ticker: string) => {
    if (selectedTickers.includes(ticker)) {
      setSelectedTickers(selectedTickers.filter(t => t !== ticker));
    } else if (selectedTickers.length < 3) {
      setSelectedTickers([...selectedTickers, ticker]);
    }
  };

  const metrics = [
    { label: 'Blended Score', key: 'blendedScore', icon: Zap, format: (v: any) => v.toString(), type: 'score' },
    { label: 'Quality Score', key: 'quality', icon: ShieldCheck, format: (v: any) => v.toFixed(1), type: 'score' },
    { label: 'Valuation Score', key: 'valuation', icon: BarChart2, format: (v: any) => v.toFixed(1), type: 'score' },
    { label: 'Price (CMP)', key: 'cmp', icon: TrendingUp, format: (v: any) => `$${v.toLocaleString()}`, type: 'value' },
    { label: 'P/E Ratio', key: 'pe', icon: BarChart2, format: (v: any) => v, type: 'ratio' },
    { label: 'P/B Ratio', key: 'pb', icon: BarChart2, format: (v: any) => v, type: 'ratio' },
    { label: 'Market Cap', key: 'mcap', icon: BarChart2, format: (v: any) => v, type: 'value' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Refined Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <ArrowRightLeft className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-black text-2xl tracking-tight">Peer Benchmarking</h3>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Relative Value Analysis</p>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant max-w-xl leading-relaxed">
              Benchmark <span className="font-bold text-on-surface">{stock.ticker}</span> against key industry competitors. 
              Identify outliers in quality and valuation to uncover mispriced opportunities.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex -space-x-3">
              {allStocks.map((s, idx) => (
                <div 
                  key={s.ticker} 
                  className={`w-12 h-12 rounded-full border-4 border-surface-container-lowest flex items-center justify-center text-[10px] font-black shadow-lg transition-transform hover:scale-110 cursor-default ${s.ticker === stock.ticker ? 'bg-primary text-white' : 'bg-surface-container-high'}`}
                  style={{ zIndex: 10 - idx }}
                >
                  {s.ticker}
                </div>
              ))}
              {selectedTickers.length < 3 && (
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="w-12 h-12 rounded-full bg-surface-container-low border-4 border-surface-container-lowest border-dashed border-outline-variant/30 flex items-center justify-center text-outline hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`h-1.5 w-4 rounded-full ${i <= selectedTickers.length ? 'bg-primary' : 'bg-outline-variant/20'}`} />
                ))}
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                {selectedTickers.length}/3 Peers
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats / Insights */}
        <div className="lg:col-span-4 bg-primary/5 p-6 rounded-2xl border border-primary/10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Sector Insight</span>
          </div>
          <p className="text-xs font-medium leading-relaxed text-on-surface-variant">
            {stock.ticker} currently trades at a <span className="text-primary font-bold">12% premium</span> to its peer group average P/E, 
            justified by a <span className="text-tertiary font-bold">15% higher Quality Score</span>.
          </p>
          <button className="mt-4 flex items-center gap-1 text-[10px] font-bold text-primary uppercase hover:underline">
            View Full Sector Report <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Suggested Peers - More Integrated */}
      {suggestedPeers.length > 0 && selectedTickers.length < 3 && (
        <div className="bg-surface-container-low/30 p-4 rounded-xl border border-outline-variant/5 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <Search className="w-3.5 h-3.5 text-outline" />
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Quick Add Peers:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedPeers.map(peer => {
              const isSelected = selectedTickers.includes(peer.ticker);
              if (isSelected) return null;
              return (
                <button
                  key={peer.ticker}
                  onClick={() => toggleTicker(peer.ticker)}
                  className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/10 rounded-lg text-[10px] font-bold hover:border-primary hover:text-primary hover:shadow-sm transition-all flex items-center gap-2 group"
                >
                  <Plus className="w-3 h-3 text-outline group-hover:text-primary" />
                  {peer.ticker}
                  <span className="text-[8px] text-outline font-medium">{peer.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Comparison Grid - Enhanced Table */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-xl overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="p-6 border-b border-outline-variant/10 min-w-[220px] sticky left-0 bg-surface-container-low/50 backdrop-blur-md z-10">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Comparison Matrix</span>
                </th>
                {allStocks.map((s) => (
                  <th key={s.ticker} className={`p-6 border-b border-outline-variant/10 min-w-[200px] transition-colors ${s.ticker === stock.ticker ? 'bg-primary/5' : ''}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-base font-black headline tracking-tight">{s.ticker}</p>
                          {s.ticker === stock.ticker && (
                            <span className="text-[8px] font-bold bg-primary text-white px-1.5 py-0.5 rounded uppercase">Base</span>
                          )}
                        </div>
                        <p className="text-[10px] text-on-surface-variant font-medium truncate max-w-[140px]">{s.name}</p>
                      </div>
                      {s.ticker !== stock.ticker && (
                        <button 
                          onClick={() => toggleTicker(s.ticker)}
                          className="p-1.5 hover:bg-error/10 rounded-lg text-outline hover:text-error transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {metrics.map((metric) => (
                <tr 
                  key={metric.label} 
                  className={`transition-colors group ${hoveredMetric === metric.key ? 'bg-surface-container-low/50' : 'hover:bg-surface-container-low/20'}`}
                  onMouseEnter={() => setHoveredMetric(metric.key)}
                  onMouseLeave={() => setHoveredMetric(null)}
                >
                  <td className="p-6 sticky left-0 bg-surface-container-lowest group-hover:bg-surface-container-low/50 transition-colors z-10">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg transition-colors ${hoveredMetric === metric.key ? 'bg-primary/10 text-primary' : 'bg-surface-container-low text-outline'}`}>
                        <metric.icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">{metric.label}</span>
                    </div>
                  </td>
                  {allStocks.map((s) => {
                    const val = (s as any)[metric.key];
                    const isBase = s.ticker === stock.ticker;
                    
                    // Calculate Delta for non-base stocks
                    let delta = null;
                    if (!isBase) {
                      const baseVal = (stock as any)[metric.key];
                      if (typeof val === 'number' && typeof baseVal === 'number') {
                        delta = ((val - baseVal) / baseVal) * 100;
                      }
                    }

                    return (
                      <td key={s.ticker} className={`p-6 transition-colors ${isBase ? 'bg-primary/[0.02]' : ''}`}>
                        <div className="flex flex-col gap-1">
                          <span className={`text-sm font-black ${isBase ? 'text-primary' : 'text-on-surface'}`}>
                            {metric.format(val)}
                          </span>
                          {delta !== null && (
                            <span className={`text-[9px] font-bold flex items-center gap-0.5 ${delta >= 0 ? 'text-tertiary' : 'text-error'}`}>
                              {delta >= 0 ? '+' : ''}{delta.toFixed(1)}% vs Base
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
              
              {/* Visual Score Bars - Refined */}
              <tr className="bg-surface-container-low/10">
                <td className="p-6 sticky left-0 bg-surface-container-low/10 backdrop-blur-md z-10">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Score Profile</span>
                    <p className="text-[9px] text-outline font-medium">Relative Strength Index</p>
                  </div>
                </td>
                {allStocks.map((s) => (
                  <td key={s.ticker} className={`p-6 transition-colors ${s.ticker === stock.ticker ? 'bg-primary/5' : ''}`}>
                    <div className="space-y-4">
                      {[
                        { label: 'Quality', val: s.quality, color: 'bg-tertiary', icon: ShieldCheck },
                        { label: 'Valuation', val: s.valuation, color: 'bg-primary', icon: BarChart2 },
                        { label: 'Management', val: s.management, color: 'bg-secondary', icon: Zap },
                      ].map((bar) => (
                        <div key={bar.label} className="space-y-1.5">
                          <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-tighter">
                            <div className="flex items-center gap-1 text-on-surface-variant">
                              <bar.icon className="w-2.5 h-2.5" />
                              <span>{bar.label}</span>
                            </div>
                            <span className="text-on-surface">{bar.val}/10</span>
                          </div>
                          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.val * 10}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={`h-full rounded-full ${bar.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Peer Selection Modal - Refined */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl border border-outline-variant/10 overflow-hidden"
            >
              <div className="p-8 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-low/30">
                <div>
                  <h4 className="font-black text-xl headline tracking-tight">Add Peer for Comparison</h4>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">Select up to 3 peers to benchmark against {stock.ticker}</p>
                </div>
                <button onClick={() => setIsSearchOpen(false)} className="p-2.5 hover:bg-surface-container-low rounded-full transition-colors border border-outline-variant/10">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 max-h-[500px] overflow-y-auto no-scrollbar space-y-8">
                {suggestedPeers.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 px-2">
                      <div className="w-1.5 h-4 bg-primary rounded-full" />
                      <h5 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Sector Peers ({stock.sector})</h5>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {suggestedPeers.map((s) => {
                        const isSelected = selectedTickers.includes(s.ticker);
                        const isDisabled = !isSelected && selectedTickers.length >= 3;
                        return (
                          <button
                            key={s.ticker}
                            disabled={isDisabled}
                            onClick={() => toggleTicker(s.ticker)}
                            className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all group ${
                              isSelected 
                                ? 'bg-primary/5 border-primary ring-1 ring-primary/20' 
                                : isDisabled 
                                  ? 'opacity-40 grayscale cursor-not-allowed border-outline-variant/10' 
                                  : 'hover:bg-surface-container-low border-outline-variant/10 hover:border-primary/30'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface'}`}>
                                {s.ticker}
                              </div>
                              <div>
                                <p className="text-sm font-black tracking-tight">{s.name}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">{s.sector}</span>
                                  <span className="w-1 h-1 bg-outline-variant rounded-full" />
                                  <span className="text-[9px] font-bold text-tertiary uppercase">Score: {s.blendedScore}</span>
                                </div>
                              </div>
                            </div>
                            {isSelected ? (
                              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
                                <ShieldCheck className="w-5 h-5" />
                              </div>
                            ) : (
                              <div className="w-8 h-8 border-2 border-outline-variant/20 rounded-full flex items-center justify-center group-hover:border-primary/40 transition-colors">
                                <Plus className="w-4 h-4 text-outline group-hover:text-primary" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-2">
                    <div className="w-1.5 h-4 bg-outline-variant rounded-full" />
                    <h5 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">All Coverage</h5>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {availableStocks.filter(s => !suggestedPeers.includes(s)).map((s) => {
                      const isSelected = selectedTickers.includes(s.ticker);
                      const isDisabled = !isSelected && selectedTickers.length >= 3;
                      return (
                        <button
                          key={s.ticker}
                          disabled={isDisabled}
                          onClick={() => toggleTicker(s.ticker)}
                          className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all group ${
                            isSelected 
                              ? 'bg-primary/5 border-primary ring-1 ring-primary/20' 
                              : isDisabled 
                                ? 'opacity-40 grayscale cursor-not-allowed border-outline-variant/10' 
                                : 'hover:bg-surface-container-low border-outline-variant/10 hover:border-primary/30'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface'}`}>
                              {s.ticker}
                            </div>
                            <div>
                              <p className="text-sm font-black tracking-tight">{s.name}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">{s.sector}</span>
                                <span className="w-1 h-1 bg-outline-variant rounded-full" />
                                <span className="text-[9px] font-bold text-tertiary uppercase">Score: {s.blendedScore}</span>
                              </div>
                            </div>
                          </div>
                          {isSelected ? (
                            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
                              <ShieldCheck className="w-5 h-5" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 border-2 border-outline-variant/20 rounded-full flex items-center justify-center group-hover:border-primary/40 transition-colors">
                              <Plus className="w-4 h-4 text-outline group-hover:text-primary" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="p-8 bg-surface-container-low/50 border-t border-outline-variant/10">
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="w-full py-4 bg-primary text-white font-black text-sm rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dim transition-all active:scale-[0.98] uppercase tracking-widest"
                >
                  Confirm Selection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
