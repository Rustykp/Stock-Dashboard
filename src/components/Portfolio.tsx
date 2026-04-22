import React, { useState, useMemo } from 'react';
import { Wallet, TrendingUp, TrendingDown, PieChart, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, Search, Filter, Download, Pencil, Check, X } from 'lucide-react';
import { MOCK_STOCKS } from '../constants';

export default function Portfolio() {
  const [holdings, setHoldings] = useState([
    { ticker: 'NVDA', shares: 150, avgCost: 450.20, currentPrice: 903.56, sector: 'Semiconductors' },
    { ticker: 'MSFT', shares: 200, avgCost: 310.45, currentPrice: 420.72, sector: 'Technology' },
    { ticker: 'GOOGL', shares: 500, avgCost: 125.60, currentPrice: 152.26, sector: 'Communication' },
    { ticker: 'JPM', shares: 300, avgCost: 145.80, currentPrice: 196.31, sector: 'Financials' },
  ]);

  const [editingTicker, setEditingTicker] = useState<string | null>(null);
  const [editValues, setEditValues] = useState({ shares: 0, avgCost: 0 });

  const { portfolioValue, totalCost, totalGain, sectorAllocation } = useMemo(() => {
    const value = holdings.reduce((acc, h) => acc + h.shares * h.currentPrice, 0);
    const cost = holdings.reduce((acc, h) => acc + h.shares * h.avgCost, 0);
    
    // Calculate sector allocation
    const sectors: Record<string, number> = {};
    holdings.forEach(h => {
      const marketValue = h.shares * h.currentPrice;
      sectors[h.sector] = (sectors[h.sector] || 0) + marketValue;
    });

    const allocation = Object.entries(sectors).map(([name, marketValue], index) => {
      const colors = ['bg-tertiary', 'bg-tertiary/70', 'bg-tertiary/40', 'bg-tertiary/20'];
      return {
        name,
        marketValue,
        weight: value > 0 ? (marketValue / value) * 100 : 0,
        color: colors[index % colors.length]
      };
    }).sort((a, b) => b.marketValue - a.marketValue);

    return {
      portfolioValue: value,
      totalCost: cost,
      totalGain: value - cost,
      sectorAllocation: allocation
    };
  }, [holdings]);

  const dayChange = 12450.80;
  const dayChangePercent = 1.24;

  const startEditing = (h: any) => {
    setEditingTicker(h.ticker);
    setEditValues({ shares: h.shares, avgCost: h.avgCost });
  };

  const cancelEditing = () => {
    setEditingTicker(null);
  };

  const saveEditing = () => {
    setHoldings(prev => prev.map(h => 
      h.ticker === editingTicker 
        ? { ...h, shares: editValues.shares, avgCost: editValues.avgCost }
        : h
    ));
    setEditingTicker(null);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface overflow-y-auto no-scrollbar p-6">
      {/* Portfolio Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-on-background tracking-tighter headline">Institutional Portfolio</h2>
          <p className="text-on-surface-variant text-sm font-medium">Account: GS-ALPHA-STRAT-01</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-surface-container-low text-on-surface text-xs font-bold rounded-sm border border-outline-variant/10 flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <Download className="w-3.5 h-3.5" /> Export Report
          </button>
          <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-sm shadow-lg shadow-primary/20 flex items-center gap-2">
            <Wallet className="w-3.5 h-3.5" /> Rebalance Portfolio
          </button>
        </div>
      </header>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Total Portfolio Value</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold font-headline">${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-tertiary">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">+2.4% vs Last Month</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Day Change</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold font-headline text-tertiary">+${dayChange.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-tertiary">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">+{dayChangePercent}% Today</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Unrealized P&L</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold font-headline text-tertiary">+${totalGain.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-tertiary">
            <span className="text-xs font-bold">+{totalCost > 0 ? ((totalGain / totalCost) * 100).toFixed(1) : '0.0'}% Total Return</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Risk Score (VaR)</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold font-headline">1.42</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-on-surface-variant">
            <span className="text-xs font-bold uppercase tracking-tighter">Low Volatility Strategy</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Holdings Table */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
              <h3 className="font-headline font-bold text-lg">Active Holdings</h3>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-3.5 h-3.5" />
                  <input className="bg-surface-container-low border-none h-8 pl-9 pr-4 text-xs rounded-sm w-48 focus:ring-1 focus:ring-primary" placeholder="Search holdings..." />
                </div>
                <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
                  <Filter className="w-4 h-4 text-outline" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Asset</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Shares</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Avg Cost</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Price</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Market Value</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">P&L</th>
                    <th className="p-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {holdings.map((h) => {
                    const isEditing = editingTicker === h.ticker;
                    const value = h.shares * h.currentPrice;
                    const gain = value - (h.shares * h.avgCost);
                    const gainPercent = h.avgCost > 0 ? (gain / (h.shares * h.avgCost)) * 100 : 0;
                    
                    return (
                      <tr key={h.ticker} className={`transition-colors group ${isEditing ? 'bg-primary/5' : 'hover:bg-surface-container-low/30'}`}>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center font-bold text-xs">
                              {h.ticker[0]}
                            </div>
                            <div>
                              <p className="text-sm font-bold">{h.ticker}</p>
                              <p className="text-[10px] text-on-surface-variant font-medium uppercase">{h.sector}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-sm font-medium text-right">
                          {isEditing ? (
                            <input 
                              type="number" 
                              className="w-20 bg-surface-container-low border border-outline-variant/20 rounded px-2 py-1 text-right text-sm focus:ring-1 focus:ring-primary outline-none"
                              value={editValues.shares}
                              onChange={(e) => setEditValues({ ...editValues, shares: parseFloat(e.target.value) || 0 })}
                            />
                          ) : (
                            h.shares
                          )}
                        </td>
                        <td className="p-4 text-sm font-medium text-right">
                          {isEditing ? (
                            <div className="flex items-center justify-end gap-1">
                              <span className="text-xs text-on-surface-variant">$</span>
                              <input 
                                type="number" 
                                className="w-24 bg-surface-container-low border border-outline-variant/20 rounded px-2 py-1 text-right text-sm focus:ring-1 focus:ring-primary outline-none"
                                value={editValues.avgCost}
                                onChange={(e) => setEditValues({ ...editValues, avgCost: parseFloat(e.target.value) || 0 })}
                              />
                            </div>
                          ) : (
                            `$${h.avgCost.toFixed(2)}`
                          )}
                        </td>
                        <td className="p-4 text-sm font-bold text-right">${h.currentPrice.toFixed(2)}</td>
                        <td className="p-4 text-sm font-bold text-right">${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                        <td className="p-4 text-right">
                          <div className="flex flex-col items-end">
                            <span className={`text-sm font-bold ${gain >= 0 ? 'text-tertiary' : 'text-error'}`}>
                              {gain >= 0 ? '+' : ''}${Math.abs(gain).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                            </span>
                            <span className={`text-[10px] font-bold ${gain >= 0 ? 'text-tertiary' : 'text-error'}`}>
                              {gain >= 0 ? '+' : ''}{gainPercent.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {isEditing ? (
                              <>
                                <button 
                                  onClick={saveEditing}
                                  className="p-1.5 bg-tertiary text-white rounded hover:bg-tertiary/90 transition-colors"
                                  title="Save"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button 
                                  onClick={cancelEditing}
                                  className="p-1.5 bg-surface-container-high text-on-surface rounded hover:bg-surface-container-highest transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button 
                                  onClick={() => startEditing(h)}
                                  className="p-2 hover:bg-surface-container-low rounded-full transition-colors opacity-0 group-hover:opacity-100 text-outline hover:text-primary"
                                  title="Edit Position"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors opacity-0 group-hover:opacity-100 text-outline">
                                  <MoreHorizontal className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Activity className="text-tertiary w-5 h-5" />
                <h3 className="font-headline font-bold text-lg">Performance vs Benchmark</h3>
              </div>
              <div className="flex gap-2">
                {['1M', '3M', '6M', '1Y', 'ALL'].map((p) => (
                  <button key={p} className={`px-3 py-1 text-[10px] font-bold rounded-sm ${p === '1Y' ? 'bg-tertiary text-white' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative h-64 w-full flex items-end gap-1">
              {/* Simulated Chart Bars/Line */}
              {Array.from({ length: 40 }).map((_, i) => {
                const height = 40 + Math.sin(i * 0.3) * 20 + (i * 1.2);
                return (
                  <div key={i} className="flex-1 bg-tertiary/20 rounded-t-sm relative group">
                    <div className="bg-tertiary w-full rounded-t-sm absolute bottom-0 transition-all duration-700" style={{ height: `${height}%` }}></div>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-container-highest text-white text-[8px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      Value: ${(portfolioValue * (height/100)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                  </div>
                );
              })}
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-outline-variant/20"></div>
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
              <span>Apr 2023</span>
              <span>Oct 2023</span>
              <span>Apr 2024</span>
            </div>
          </div>
        </div>

        {/* Right Column: Allocation & Risk */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Sector Allocation */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <PieChart className="text-tertiary w-5 h-5" />
              <h3 className="font-headline font-bold text-lg">Sector Allocation</h3>
            </div>
            <div className="space-y-4">
              {sectorAllocation.map((s) => (
                <div key={s.name} className="space-y-1.5 group/sector relative">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{s.name}</span>
                    <span>{s.weight.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden cursor-help">
                    <div className={`${s.color} h-full transition-all duration-1000`} style={{ width: `${s.weight}%` }}></div>
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-surface-container-highest text-white text-[10px] rounded shadow-xl opacity-0 group-hover/sector:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap border border-outline-variant/20">
                    <div className="font-bold mb-1">{s.name}</div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/60">Market Value:</span>
                      <span className="font-mono font-bold">${s.marketValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/60">Allocation:</span>
                      <span className="font-mono font-bold">{s.weight.toFixed(2)}%</span>
                    </div>
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-surface-container-highest"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Analytics */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
            <h3 className="font-headline font-bold text-lg mb-6">Risk Analytics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Beta (S&P 500)</p>
                <p className="text-lg font-extrabold">1.18</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Sharpe Ratio</p>
                <p className="text-lg font-extrabold text-tertiary">2.45</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Max Drawdown</p>
                <p className="text-lg font-extrabold text-error">-12.4%</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Yield on Cost</p>
                <p className="text-lg font-extrabold">3.2%</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
            <h3 className="font-headline font-bold text-lg mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { type: 'BUY', ticker: 'NVDA', amount: '$45,000', date: '2h ago', status: 'Filled' },
                { type: 'DIVIDEND', ticker: 'MSFT', amount: '+$420.00', date: 'Yesterday', status: 'Settled' },
                { type: 'SELL', ticker: 'AAPL', amount: '$128,000', date: '2 days ago', status: 'Filled' },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${activity.type === 'BUY' ? 'bg-tertiary/10 text-tertiary' : activity.type === 'SELL' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}`}>
                      {activity.type[0]}
                    </div>
                    <div>
                      <p className="text-xs font-bold">{activity.type} {activity.ticker}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold">{activity.amount}</p>
                    <p className="text-[9px] font-bold text-on-surface-variant uppercase">{activity.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-xs font-bold text-tertiary hover:underline">View All Transactions</button>
          </div>
        </div>
      </div>
    </div>
  );
}
