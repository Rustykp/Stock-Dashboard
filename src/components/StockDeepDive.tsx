import React, { useState } from 'react';
import { Search, Bell, Settings, Verified, Lightbulb, AlertTriangle, Users, ChevronLeft, SlidersHorizontal, ArrowRight, ArrowRightLeft, CheckCircle2 } from 'lucide-react';
import { Stock, DeepDiveSubView } from '../types';
import QualityDetail from './deep-dive/QualityDetail';
import ValuationDetail from './deep-dive/ValuationDetail';
import ManagementDetail from './deep-dive/ManagementDetail';
import TechnicalsDetail from './deep-dive/TechnicalsDetail';
import ThesisDetail from './deep-dive/ThesisDetail';
import GrowthDriversDetail from './deep-dive/GrowthDriversDetail';
import DataImportDetail from './deep-dive/DataImportDetail';
import ComparisonDetail from './deep-dive/ComparisonDetail';
import SentimentFlows from './SentimentFlows';

interface StockDeepDiveProps {
  stock: Stock;
  onBack: () => void;
}

export default function StockDeepDive({ stock, onBack }: StockDeepDiveProps) {
  const [activeSubView, setActiveSubView] = useState<DeepDiveSubView>('summary');
  const [isReviewRequested, setIsReviewRequested] = useState(false);

  const handleRequestReview = () => {
    setIsReviewRequested(true);
    // In a real app, this would trigger an API call
    setTimeout(() => {
      // Mock reset or success state could go here
    }, 3000);
  };

  React.useEffect(() => {
    const handleNavigate = (e: any) => {
      if (e.detail) {
        setActiveSubView(e.detail);
      }
    };
    window.addEventListener('navigate-subview', handleNavigate);
    return () => window.removeEventListener('navigate-subview', handleNavigate);
  }, []);

  const handleBack = () => {
    if (activeSubView !== 'summary') {
      setActiveSubView('summary');
    } else {
      onBack();
    }
  };

  const renderSubView = () => {
    switch (activeSubView) {
      case 'quality':
        return <QualityDetail stock={stock} />;
      case 'valuation':
        return <ValuationDetail stock={stock} />;
      case 'valuation-adjust':
        return <ValuationDetail stock={stock} initialAdjust={true} />;
      case 'management':
        return <ManagementDetail stock={stock} />;
      case 'technicals':
        return <TechnicalsDetail stock={stock} />;
      case 'thesis':
        return <ThesisDetail stock={stock} />;
      case 'growth-drivers':
        return <GrowthDriversDetail stock={stock} />;
      case 'data-import':
        return <DataImportDetail stock={stock} />;
      case 'comparison':
        return <ComparisonDetail stock={stock} />;
      case 'sentiment-flows':
        return <SentimentFlows stock={stock} />;
      default:
        return renderSummary();
    }
  };

  const renderSummary = () => (
    <>
      {/* Top Section: Header & Key Stats */}
      <section className="grid grid-cols-12 gap-6 mb-8">
        {/* Ticker Header */}
        <div className="col-span-12 lg:col-span-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-tertiary bg-tertiary-container/10 px-2 py-0.5 rounded">NASDAQ: {stock.ticker}</span>
              <span className="text-on-surface-variant text-xs font-medium">{stock.sector}</span>
            </div>
            <h2 className="text-4xl font-extrabold text-on-background tracking-tighter headline">{stock.name}</h2>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Current Price</span>
                <span className="text-2xl font-bold font-headline">${stock.cmp}</span>
              </div>
              <div className="w-[1px] h-8 bg-outline-variant/30"></div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">24H Change</span>
                <span className="text-2xl font-bold font-headline text-tertiary">+4.28%</span>
              </div>
            </div>
          </div>
          {/* Trust Header */}
          <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-6 ring-1 ring-outline-variant/10">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-surface-container" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
                <circle className="text-tertiary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="175" strokeDashoffset="35" strokeWidth="4"></circle>
              </svg>
              <span className="absolute text-sm font-bold">82%</span>
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Completeness Score</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg font-bold text-on-surface">Institutional Buy</span>
                <div className="px-2 py-0.5 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded uppercase">High Confidence</div>
              </div>
            </div>
          </div>
        </div>
        {/* Action Block (Right Column Top) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col justify-end">
          <div className="bg-primary p-4 rounded-lg flex flex-col gap-3">
            <button className="w-full py-2.5 bg-tertiary text-on-tertiary font-bold text-sm rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-tertiary/20">
              <Verified className="w-4.5 h-4.5 fill-current" />
              Mark as Verified
            </button>
            <button 
              onClick={() => setActiveSubView('comparison')}
              className="w-full py-2.5 bg-surface-container-highest/20 text-on-primary font-medium text-sm rounded-sm border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowRightLeft className="w-4 h-4" />
              Compare with Peers
            </button>
            <button 
              onClick={handleRequestReview}
              disabled={isReviewRequested}
              className={`w-full py-2.5 font-medium text-xs rounded-sm border transition-all flex items-center justify-center gap-2 ${
                isReviewRequested 
                  ? 'bg-tertiary/20 text-tertiary border-tertiary/30 cursor-default' 
                  : 'bg-surface-container-highest/10 text-on-primary/70 border-white/5 hover:bg-white/5'
              }`}
            >
              {isReviewRequested ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Review Requested
                </>
              ) : (
                'Request Peer Review'
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Scoring Breakdown */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-on-surface-variant">Scoring Breakdown</h3>
          <div className="bg-surface-container-lowest p-5 rounded-xl space-y-6">
            {/* Quality */}
            <button 
              onClick={() => setActiveSubView('quality')}
              className="w-full flex items-center justify-between group hover:bg-surface-container-low p-2 -m-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold group-hover:text-tertiary transition-colors">Quality</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-medium">Core Moat</span>
              </div>
              <div className="h-12 w-12 bg-surface-container-low rounded-full flex items-center justify-center ring-2 ring-tertiary ring-offset-2 group-hover:scale-110 transition-transform">
                <span className="font-bold text-sm">{stock.quality}</span>
              </div>
            </button>
            {/* Valuation */}
            <button 
              onClick={() => setActiveSubView('valuation')}
              className="w-full flex items-center justify-between group hover:bg-surface-container-low p-2 -m-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold group-hover:text-error transition-colors">Valuation</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-medium">DCF Adjusted</span>
              </div>
              <div className="h-12 w-12 bg-surface-container-low rounded-full flex items-center justify-center ring-2 ring-error ring-offset-2 group-hover:scale-110 transition-transform">
                <span className="font-bold text-sm">{stock.valuation}</span>
              </div>
            </button>
            {/* Management */}
            <button 
              onClick={() => setActiveSubView('management')}
              className="w-full flex items-center justify-between group hover:bg-surface-container-low p-2 -m-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold group-hover:text-tertiary-fixed-dim transition-colors">Management</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-medium">History & ESG</span>
              </div>
              <div className="h-12 w-12 bg-surface-container-low rounded-full flex items-center justify-center ring-2 ring-tertiary-fixed-dim ring-offset-2 group-hover:scale-110 transition-transform">
                <span className="font-bold text-sm">{stock.management}</span>
              </div>
            </button>
            {/* Technicals */}
            <button 
              onClick={() => setActiveSubView('technicals')}
              className="w-full flex items-center justify-between group hover:bg-surface-container-low p-2 -m-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold group-hover:text-outline transition-colors">Technicals</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-medium">RSI / EMA 200</span>
              </div>
              <div className="h-12 w-12 bg-surface-container-low rounded-full flex items-center justify-center ring-2 ring-outline-variant ring-offset-2 group-hover:scale-110 transition-transform">
                <span className="font-bold text-sm">{stock.technicals}</span>
              </div>
            </button>
          </div>
          {/* Sector Benchmarking */}
          <div className="bg-surface-container-low p-5 rounded-xl">
            <span className="text-xs font-bold text-on-surface-variant uppercase">Vs Industry Average</span>
            <div className="mt-4 space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>GROSS MARGIN</span>
                  <span>72.4%</span>
                </div>
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full w-[85%]"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold">
                  <span>PE RATIO</span>
                  <span>74.1x</span>
                </div>
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="bg-error h-full w-[95%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: DCF & Framework */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          {/* DCF Header */}
          <div 
            onClick={() => setActiveSubView('valuation')}
            className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden cursor-pointer group hover:ring-2 hover:ring-tertiary transition-all"
          >
            <div className="absolute top-0 right-0 p-3">
              <span className="text-[10px] font-bold text-tertiary bg-tertiary/10 px-2 py-1 rounded">DCF MODEL v4.2</span>
            </div>
            <h3 className="text-xl font-extrabold headline mb-6 group-hover:text-tertiary transition-colors">Valuation Thesis</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Terminal Growth</p>
                <p className="text-lg font-bold">3.5%</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">WACC</p>
                <p className="text-lg font-bold">8.42%</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg border-b-2 border-tertiary">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Fair Value</p>
                <p className="text-lg font-bold">$924.18</p>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-2 w-8 bg-tertiary rounded-full"></span>
                <span className="h-2 w-8 bg-tertiary/40 rounded-full"></span>
                <span className="h-2 w-8 bg-tertiary/10 rounded-full"></span>
              </div>
              <span 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSubView('valuation-adjust');
                }}
                className="text-xs font-bold text-tertiary flex items-center gap-1 hover:underline"
              >
                Adjust Inputs <SlidersHorizontal className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
          {/* Thesis Section */}
          <div 
            onClick={() => setActiveSubView('thesis')}
            className="grid grid-cols-2 gap-6 cursor-pointer group"
          >
            <div className="col-span-2 md:col-span-1 bg-surface-container-lowest p-6 rounded-xl group-hover:ring-2 group-hover:ring-tertiary transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-tertiary fill-current" />
                  <h4 className="font-bold text-sm uppercase tracking-tight">Growth Thesis</h4>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSubView('growth-drivers');
                  }}
                  className="text-[10px] font-bold text-tertiary hover:underline flex items-center gap-1"
                >
                  Growth Drivers <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                Domination of H100/B200 architecture ensures 80%+ market share in AI training. Software-side moats (CUDA) creating high switching costs for hyperscalers.
              </p>
              <div className="mt-4 flex items-center gap-1 text-[10px] font-bold text-tertiary uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                Drill Down <ArrowRight className="w-3 h-3" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1 bg-error-container/5 p-6 rounded-xl ring-1 ring-error/10 group-hover:ring-2 group-hover:ring-error transition-all">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-error fill-current" />
                <h4 className="font-bold text-sm uppercase tracking-tight">Red Flags</h4>
              </div>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                Geopolitical constraints on China shipments. Internal ASIC development by major cloud providers (TPUs/Inferentia) posing long-term competition.
              </p>
            </div>
          </div>
          {/* Management Assessment */}
          <div 
            onClick={() => setActiveSubView('management')}
            className="bg-surface-container-lowest p-6 rounded-xl cursor-pointer group hover:ring-2 hover:ring-tertiary transition-all"
          >
            <h4 className="font-bold text-sm uppercase tracking-tight mb-4 group-hover:text-tertiary transition-colors">Management Assessment</h4>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium">Jensen Huang (Founder-Led)</span>
                  <span className="text-[10px] font-bold text-tertiary">9.8 SCORE</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Exceptional capital allocation record. Early pivot to accelerated computing has proven visionary. Strong internal culture with high retention in key engineering teams.
                </p>
              </div>
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container ring-1 ring-outline-variant/10 group-hover:scale-105 transition-transform">
                <img
                  alt="CEO Professional Profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtf1tWQ3r50C-7TxwPxh7C7eNKU35VB6bA-11ozU72dCB3nQ_9-Ifew8yQ7c0FIaW-qRQXmJHESChAjB5nkzfsiTFOZfbjRB6jiNwoQRJcZUsK43YuSUu_ALL4bABZwxt41F-CEWfGhphham42Nhm28Xp-huYTOgNVRLONGNNIwRHuBKn8MyHs2FSSwg9_oV9itBi4dfL2UzZ6gCRmcFxOFQGgm2KDc6olBsK0R4aU9jDYQeJ9A_qVV_wFEGYJ3m-Vtl9zMaaeRuu5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Financials & Data */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-on-surface-variant">Quick Financials</h3>
          <div className="bg-surface-container-lowest rounded-xl divide-y divide-outline-variant/10">
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs text-on-surface-variant font-medium">ROCE</span>
              <span className="text-sm font-bold text-on-surface">62.1%</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs text-on-surface-variant font-medium">Debt/Equity</span>
              <span className="text-sm font-bold text-on-surface">0.14x</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs text-on-surface-variant font-medium">Div Yield</span>
              <span className="text-sm font-bold text-on-surface">0.02%</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs text-on-surface-variant font-medium">FCF Yield</span>
              <span className="text-sm font-bold text-on-surface">2.4%</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs text-on-surface-variant font-medium">Price/Sales</span>
              <span className="text-sm font-bold text-error">32.8x</span>
            </div>
          </div>
          {/* FCF History Visualization */}
          <div className="bg-surface-container-low p-5 rounded-xl">
            <h4 className="text-[10px] font-bold text-on-surface-variant uppercase mb-4">FCF History (5yr)</h4>
            <div className="flex items-end gap-2 h-24">
              <div className="flex-1 bg-tertiary/20 h-[30%] rounded-t-sm"></div>
              <div className="flex-1 bg-tertiary/20 h-[45%] rounded-t-sm"></div>
              <div className="flex-1 bg-tertiary/20 h-[40%] rounded-t-sm"></div>
              <div className="flex-1 bg-tertiary/60 h-[70%] rounded-t-sm"></div>
              <div className="flex-1 bg-tertiary h-[100%] rounded-t-sm"></div>
            </div>
            <div className="flex justify-between mt-2 text-[8px] font-bold text-on-surface-variant">
              <span>2019</span>
              <span>2023</span>
            </div>
          </div>
          {/* Analyst Coverage */}
          <div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-tertiary">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-tertiary" />
              <span className="text-[10px] font-bold uppercase">Consensus</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium">Goldman Sachs</span>
                <span className="font-bold text-tertiary">BUY</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-medium">Morgan Stanley</span>
                <span className="font-bold text-tertiary">BUY</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-medium">JP Morgan</span>
                <span className="font-bold text-on-surface-variant">HOLD</span>
              </div>
            </div>
          </div>

          {/* Sentiment & Flows Quick View */}
          <div 
            onClick={() => setActiveSubView('sentiment-flows')}
            className="bg-surface-container-lowest p-4 rounded-xl cursor-pointer group hover:ring-2 hover:ring-primary transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase text-on-surface-variant">Sentiment & Flows</span>
              <ArrowRight className="w-3 h-3 text-outline group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-outline uppercase">Inst. Flow</span>
                <span className="text-xs font-bold text-tertiary">+$428M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-outline uppercase">Social Pulse</span>
                <span className="text-xs font-bold text-tertiary">BULLISH</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[78%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface">
      {/* TopAppBar */}
      <header className="bg-slate-50 dark:bg-slate-900 flex justify-between items-center w-full px-6 h-14 z-10 border-b border-outline-variant/10">
        <div className="flex items-center gap-4 flex-1">
          <button onClick={handleBack} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors flex items-center gap-2 group shrink-0">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">{activeSubView === 'summary' ? 'Back to Market' : 'Back to Summary'}</span>
          </button>

          {/* Mobile Subview Selector */}
          <div className="md:hidden flex-1 ml-4">
            <select 
              value={activeSubView}
              onChange={(e) => setActiveSubView(e.target.value as DeepDiveSubView)}
              className="w-full bg-surface-container-low border-none rounded-sm px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-on-surface focus:ring-1 focus:ring-primary"
            >
              <option value="summary">Overview</option>
              <option value="quality">Quality</option>
              <option value="valuation">Valuation</option>
              <option value="thesis">Thesis</option>
              <option value="growth-drivers">Growth Drivers</option>
              <option value="management">Management</option>
              <option value="technicals">Technicals</option>
              <option value="sentiment-flows">Sentiment & Flows</option>
              <option value="data-import">Data Import</option>
              <option value="comparison">Peer Comparison</option>
            </select>
          </div>

          <nav className="hidden lg:flex items-center gap-1 h-full ml-4 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveSubView('summary')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'summary' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveSubView('quality')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'quality' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Quality
            </button>
            <button 
              onClick={() => setActiveSubView('valuation')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView.includes('valuation') ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Valuation
            </button>
            <button 
              onClick={() => setActiveSubView('thesis')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'thesis' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Thesis
            </button>
            <button 
              onClick={() => setActiveSubView('growth-drivers')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'growth-drivers' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Growth Drivers
            </button>
            <button 
              onClick={() => setActiveSubView('management')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'management' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Management
            </button>
            <button 
              onClick={() => setActiveSubView('technicals')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'technicals' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Technicals
            </button>
            <button 
              onClick={() => setActiveSubView('sentiment-flows')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'sentiment-flows' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Sentiment
            </button>
            <button 
              onClick={() => setActiveSubView('data-import')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'data-import' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Data
            </button>
            <button 
              onClick={() => setActiveSubView('comparison')}
              className={`text-[10px] font-bold h-14 flex items-center px-2 transition-all whitespace-nowrap uppercase tracking-wider ${activeSubView === 'comparison' ? 'text-slate-900 border-b-2 border-slate-700' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Peers
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-4 ml-6">
          <div className="flex items-center gap-2 px-3 py-1 bg-tertiary-container/20 rounded-lg">
            <Verified className="text-tertiary w-4 h-4 fill-current" />
            <span className="text-xs font-bold text-tertiary uppercase">Verified Analyst</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 flex items-center justify-center hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors duration-200">
              <Bell className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            </button>
            <div className="ml-2 w-8 h-8 rounded-full overflow-hidden bg-surface-container-high ring-1 ring-outline-variant">
              <img
                alt="Analyst Profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb8Ra0Mgt_oOEzgpZp45B0lnQI2IS8Ll9CjfcyALO8HGGIzCoz76W-yGXOJbO_YwJ1_JWxBYLfxZY-1cmEvHeAX9Gawjaq3cvV6ZpEgD00gM1sCVK2_wi2xC61ZdSeE5sCVDa7I6qn-d-Ih_xk5DKPDA47OgFsYHfojBiihOC-n39JUvwlNf3MM1BtQn5PSiNFiW0IiKnAJwRyDNIEjlTrz7L4VvWaFLQajwZd1cu0nB1B9ZsGbT-N9KHYxYii1lxHmIJvtqrC0_bn"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-6 bg-surface">
        {renderSubView()}
      </main>
    </div>
  );
}
