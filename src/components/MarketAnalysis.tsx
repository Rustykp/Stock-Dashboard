import React, { useState, useEffect } from 'react';
import { Search, Bell, Settings, Verified, History, AlertTriangle, TrendingUp, CheckCircle2, LayoutGrid, ArrowRightLeft, X, Star } from 'lucide-react';
import { MOCK_STOCKS } from '../constants';
import { Stock } from '../types';

interface MarketAnalysisProps {
  onStockClick: (stock: Stock) => void;
}

type FilterType = 'best' | 'value' | 'watchlist' | 'verified' | 'tier1' | 'tier2' | 'tier3' | 'all';

export default function MarketAnalysis({ onStockClick }: MarketAnalysisProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('market_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('market_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (e: React.MouseEvent, ticker: string) => {
    e.stopPropagation();
    setWatchlist(prev => 
      prev.includes(ticker) ? prev.filter(t => t !== ticker) : [...prev, ticker]
    );
  };

  const filteredStocks = MOCK_STOCKS.filter(stock => {
    const matchesSearch = 
      stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.sector.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (activeFilter === 'best') return stock.blendedScore >= 80;
    if (activeFilter === 'value') return stock.valuation >= 6;
    if (activeFilter === 'watchlist') return watchlist.includes(stock.ticker);
    if (activeFilter === 'verified') return stock.status === 'Verified';
    if (activeFilter === 'tier1') return stock.quality >= 9;
    if (activeFilter === 'tier2') return stock.quality >= 7 && stock.quality < 9;
    if (activeFilter === 'tier3') return stock.quality < 7;
    
    return true;
  });

  const tier1Count = MOCK_STOCKS.filter(s => s.quality >= 9).length;
  const tier2Count = MOCK_STOCKS.filter(s => s.quality >= 7 && s.quality < 9).length;
  const tier3Count = MOCK_STOCKS.filter(s => s.quality < 7).length;
  const verifiedCount = MOCK_STOCKS.filter(s => s.status === 'Verified').length;
  const totalCount = MOCK_STOCKS.length;
  const verifiedPercentage = Math.round((verifiedCount / totalCount) * 100);

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface">
      {/* TopAppBar */}
      <header className="bg-slate-50 dark:bg-slate-900 flex justify-between items-center w-full px-6 h-14 shrink-0 z-10 border-b border-transparent">
        <div className="flex items-center gap-6 flex-1">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
            <input
              className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-sm pl-10 pr-10 py-1.5 text-sm focus:ring-1 focus:ring-primary transition-all"
              placeholder="Search tickers, sectors or analysts..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <nav className="hidden md:flex items-center gap-6 h-full">
            <a className="text-slate-900 dark:text-slate-50 font-semibold border-b-2 border-slate-700 h-14 flex items-center px-1 text-sm" href="#">Screener</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-container rounded-sm border border-outline-variant/20">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">Verified Analyst</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-500 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-full transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-300 overflow-hidden ring-1 ring-slate-200">
            <img
              alt="Analyst Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtf1tWQ3r50C-7TxwPxh7C7eNKU35VB6bA-11ozU72dCB3nQ_9-Ifew8yQ7c0FIaW-qRQXmJHESChAjB5nkzfsiTFOZfbjRB6jiNwoQRJcZUsK43YuSUu_ALL4bABZwxt41F-CEWfGhphham42Nhm28Xp-huYTOgNVRLONGNNIwRHuBKn8MyHs2FSSwg9_oV9itBi4dfL2UzZ6gCRmcFxOFQGgm2KDc6olBsK0R4aU9jDYQeJ9A_qVV_wFEGYJ3m-Vtl9zMaaeRuu5"
            />
          </div>
        </div>
      </header>

      {/* Ticker Tape */}
      <div className="h-10 bg-surface-dim flex items-center overflow-hidden border-b border-transparent">
        <div className="flex items-center animate-scroll whitespace-nowrap gap-8 px-6">
          {[1, 2].map((i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">S&P 500</span>
                <span className="text-[11px] font-medium text-tertiary">5,241.53 +0.42%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">NASDAQ</span>
                <span className="text-[11px] font-medium text-tertiary">16,384.47 +0.18%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">USD/JPY</span>
                <span className="text-[11px] font-medium text-error">151.34 -0.04%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">GOLD</span>
                <span className="text-[11px] font-medium text-tertiary">2,185.30 +1.21%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">NVDA</span>
                <span className="text-[11px] font-medium text-tertiary">903.56 +2.45%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold font-headline text-on-surface">AAPL</span>
                <span className="text-[11px] font-medium text-error">171.37 -0.88%</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Page Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Verified className="text-tertiary w-3.5 h-3.5 fill-current" />
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Master Screening Desk</span>
            </div>
            <h2 className="text-3xl font-extrabold font-headline text-on-background tracking-tight">Market Analysis Grid</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-surface-container-low p-1 rounded-sm flex gap-1">
              <button 
                onClick={() => setActiveFilter('best')}
                className={`px-4 py-1.5 text-xs font-bold rounded-sm shadow-sm transition-all ${
                  activeFilter === 'best' 
                    ? 'bg-surface-container-lowest text-on-surface' 
                    : 'text-on-surface-variant hover:bg-surface-container-highest/50'
                }`}
              >
                Best of Best
              </button>
              <button 
                onClick={() => setActiveFilter('value')}
                className={`px-4 py-1.5 text-xs font-bold rounded-sm transition-all ${
                  activeFilter === 'value' 
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm' 
                    : 'text-on-surface-variant hover:bg-surface-container-highest/50'
                }`}
              >
                Deep Value
              </button>
              <button 
                onClick={() => setActiveFilter('watchlist')}
                className={`px-4 py-1.5 text-xs font-bold rounded-sm transition-all ${
                  activeFilter === 'watchlist' 
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm' 
                    : 'text-on-surface-variant hover:bg-surface-container-highest/50'
                }`}
              >
                Watchlist
              </button>
            </div>
            <div className="h-8 w-[1px] bg-outline-variant/30 mx-2"></div>
            <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-sm">
              <button className="p-1.5 rounded-sm bg-surface-container-lowest text-on-surface" title="Standard Density">
                <LayoutGrid className="w-3.5 h-3.5 fill-current" />
              </button>
              <button className="p-1.5 rounded-sm text-on-surface-variant hover:bg-surface-container-highest/50" title="Compact Density">
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Data Grid */}
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-transparent">
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-primary text-on-primary">
                <tr>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider">Ticker</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider">Name</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider">Sector</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider w-40">Blended Score</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider">Quality / Val / Mgmt</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-right">CMP</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-right">P/E</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-right">P/B</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-right">MCAP</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider">Trust Status</th>
                  <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-0">
                {filteredStocks.length > 0 ? (
                  filteredStocks.map((stock, idx) => (
                    <tr
                      key={stock.ticker}
                      onClick={() => onStockClick(stock)}
                      className={`${idx % 2 === 1 ? 'bg-surface-container-low/50' : ''} hover:bg-surface-container-low transition-colors group cursor-pointer`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={(e) => toggleWatchlist(e, stock.ticker)}
                            className={`p-1 rounded-full transition-colors ${
                              watchlist.includes(stock.ticker) 
                                ? 'text-tertiary' 
                                : 'text-outline-variant hover:text-on-surface-variant'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${watchlist.includes(stock.ticker) ? 'fill-current' : ''}`} />
                          </button>
                          <div className={`w-1 h-6 rounded-full ${
                            stock.status === 'Verified' ? 'bg-tertiary' :
                            stock.status === 'Stale' ? 'bg-tertiary-dim' : 'bg-error'
                          }`}></div>
                          <span className="font-bold text-sm text-on-background">{stock.ticker}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm font-medium text-on-surface">{stock.name}</td>
                      <td className="py-4 px-4 text-xs text-on-surface-variant">{stock.sector}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div
                              className={`h-full ${stock.blendedScore > 80 ? 'bg-tertiary' : stock.blendedScore > 60 ? 'bg-secondary' : 'bg-error'}`}
                              style={{ width: `${stock.blendedScore}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-bold font-headline">{stock.blendedScore}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-on-surface-variant font-bold uppercase">
                              {Math.round(stock.quality * 10)} / {Math.round(stock.valuation * 10)} / {Math.round(stock.management * 10)}
                            </span>
                            <svg className="w-20 h-4 mt-1 overflow-visible">
                              <path
                                className={stock.status === 'Needs Review' ? 'text-error' : 'text-tertiary-fixed-dim'}
                                d={stock.status === 'Needs Review'
                                  ? "M0 2 L5 6 L10 10 L15 14 L20 12 L25 10 L30 14 L35 18 L40 16 L45 20 L50 18 L55 22 L60 20 L65 24 L70 22 L75 26 L80 24"
                                  : "M0 8 L5 4 L10 6 L15 2 L20 5 L25 3 L30 7 L35 4 L40 5 L45 2 L50 6 L55 3 L60 5 L65 1 L70 4 L75 2 L80 6"
                                }
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              ></path>
                            </svg>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm font-headline text-right font-bold">${stock.cmp}</td>
                      <td className="py-4 px-4 text-sm text-right text-on-surface-variant">{stock.pe}</td>
                      <td className="py-4 px-4 text-sm text-right text-on-surface-variant">{stock.pb}</td>
                      <td className="py-4 px-4 text-sm text-right font-medium">{stock.mcap}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm border ${
                          stock.status === 'Verified' ? 'bg-surface-container text-tertiary border-tertiary/20' :
                          stock.status === 'Stale' ? 'bg-surface-container text-outline border-outline/20' :
                          'bg-error-container/20 text-error border-error/20'
                        }`}>
                          {stock.status === 'Verified' && <CheckCircle2 className="w-3 h-3 fill-current" />}
                          {stock.status === 'Stale' && <History className="w-3 h-3" />}
                          {stock.status === 'Needs Review' && <AlertTriangle className="w-3 h-3" />}
                          {stock.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onStockClick(stock);
                            setTimeout(() => {
                              window.dispatchEvent(new CustomEvent('navigate-subview', { detail: 'comparison' }));
                            }, 100);
                          }}
                          className="p-2 hover:bg-primary/10 rounded-full text-on-surface-variant hover:text-primary transition-colors"
                          title="Compare with Peers"
                        >
                          <ArrowRightLeft className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={11} className="py-20 text-center">
                      <div className="flex flex-col items-center gap-2 text-on-surface-variant">
                        <Search className="w-8 h-8 opacity-20" />
                        <p className="text-sm font-medium">No stocks found matching "{searchQuery}"</p>
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="text-xs text-primary font-bold hover:underline"
                        >
                          Clear Search
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Summary / Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button 
            onClick={() => setActiveFilter(activeFilter === 'verified' ? 'all' : 'verified')}
            className={`text-left bg-surface-container-low p-5 rounded-xl border transition-all hover:ring-2 hover:ring-tertiary/50 ${
              activeFilter === 'verified' ? 'border-tertiary ring-2 ring-tertiary/20' : 'border-outline-variant/10'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-on-surface uppercase tracking-widest">Market Breadth</h3>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-tertiary">{verifiedPercentage}% Verified</span>
                <TrendingUp className="w-4 h-4 text-tertiary" />
              </div>
            </div>
            <div className="flex items-end gap-1 h-24 mb-3">
              {[30, 45, 60, 90, 75, 50, 25].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm transition-all ${
                    activeFilter === 'verified' ? 'bg-tertiary' : 'bg-tertiary/20'
                  }`} 
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              {verifiedCount} of {totalCount} assets are currently verified. Click to filter for high-integrity coverage.
            </p>
          </button>

          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-on-surface uppercase tracking-widest">Quality Conviction</h3>
              <CheckCircle2 className="w-4 h-4 text-tertiary" />
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => setActiveFilter(activeFilter === 'tier1' ? 'all' : 'tier1')}
                className={`w-full flex items-center justify-between p-2 rounded-sm transition-colors ${
                  activeFilter === 'tier1' ? 'bg-tertiary/10 ring-1 ring-tertiary/30' : 'hover:bg-surface-container-high'
                }`}
              >
                <span className={`text-xs ${activeFilter === 'tier1' ? 'font-bold text-tertiary' : 'text-on-surface'}`}>Tier 1 (Core Focus)</span>
                <span className="text-xs font-bold font-headline">{tier1Count} Assets</span>
              </button>
              <button 
                onClick={() => setActiveFilter(activeFilter === 'tier2' ? 'all' : 'tier2')}
                className={`w-full flex items-center justify-between p-2 rounded-sm transition-colors ${
                  activeFilter === 'tier2' ? 'bg-secondary/10 ring-1 ring-secondary/30' : 'hover:bg-surface-container-high'
                }`}
              >
                <span className={`text-xs ${activeFilter === 'tier2' ? 'font-bold text-secondary' : 'text-on-surface'}`}>Tier 2 (Growth Proxy)</span>
                <span className="text-xs font-bold font-headline">{tier2Count} Assets</span>
              </button>
              <button 
                onClick={() => setActiveFilter(activeFilter === 'tier3' ? 'all' : 'tier3')}
                className={`w-full flex items-center justify-between p-2 rounded-sm transition-colors ${
                  activeFilter === 'tier3' ? 'bg-error/10 ring-1 ring-error/30' : 'hover:bg-surface-container-high'
                }`}
              >
                <span className={`text-xs ${activeFilter === 'tier3' ? 'font-bold text-error' : 'text-on-surface'}`}>Tier 3 (Value Trap)</span>
                <span className="text-xs font-bold font-headline">{tier3Count} Assets</span>
              </button>
            </div>
          </div>
          <div className="bg-primary text-white p-6 rounded-xl border border-primary-dim/20 relative overflow-hidden shadow-lg shadow-primary/20">
            <div className="relative z-10">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-2">Portfolio Delta</h3>
              <div className="text-4xl font-extrabold font-headline mb-4 text-white">+12.4%</div>
              <p className="text-[11px] text-white/95 leading-relaxed font-medium">Net outperformance vs. Benchmark since Q1 rebalance. Analysis of Quality Factor suggests 2.1% Alpha contribution from technology overweight.</p>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
