import React, { useState, useEffect } from 'react';
import { Search, Rocket, Brain, FileText, Database, ShieldCheck, ArrowRight, Loader2, TrendingUp, TrendingDown, Zap, Target, BarChart3 } from 'lucide-react';
import { getAIAnalysis } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

interface NewAnalysisLaunchpadProps {
  onStartAnalysis: (ticker: string, name: string) => void;
}

export default function NewAnalysisLaunchpad({ onStartAnalysis }: NewAnalysisLaunchpadProps) {
  const [ticker, setTicker] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [aiData, setAiData] = useState<{ bullCase: string; bearCase: string; catalysts: string[] } | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('quality');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker) return;

    setIsSearching(true);
    // Simulate ticker discovery
    setTimeout(() => {
      setCompanyName(ticker.toUpperCase() === 'AAPL' ? 'Apple Inc.' : 
                     ticker.toUpperCase() === 'MSFT' ? 'Microsoft Corp.' : 
                     ticker.toUpperCase() === 'GOOGL' ? 'Alphabet Inc.' : 
                     ticker.toUpperCase() === 'TSLA' ? 'Tesla, Inc.' : 
                     `${ticker.toUpperCase()} Corp.`);
      setIsSearching(false);
      setShowResults(true);
    }, 800);
  };

  const fetchAIInsights = async () => {
    if (!ticker || !companyName) return;
    setIsLoadingAI(true);
    const data = await getAIAnalysis(ticker, companyName);
    setAiData(data);
    setIsLoadingAI(false);
  };

  useEffect(() => {
    if (showResults) {
      fetchAIInsights();
    }
  }, [showResults]);

  const templates = [
    { id: 'quality', label: 'Quality/Moat', description: 'Focus on ROIC, margins, and competitive positioning.', icon: ShieldCheck },
    { id: 'value', label: 'Deep Value', description: 'Focus on asset backing, DCF margins of safety, and mean reversion.', icon: Target },
    { id: 'growth', label: 'Growth/Momentum', description: 'Focus on TAM expansion, segment growth rates, and breakouts.', icon: Zap },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-surface p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-primary">
            <Rocket className="w-6 h-6" />
            <h2 className="text-2xl font-extrabold tracking-tight uppercase">Research Launchpad</h2>
          </div>
          <p className="text-on-surface-variant max-w-2xl">
            Initiate institutional-grade coverage. Our AI engine will synthesize baseline intelligence 
            while you configure your research framework.
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-surface-container-low p-8 rounded-sm border border-outline-variant/10 shadow-sm">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input 
                type="text" 
                placeholder="Enter Ticker (e.g., AAPL, MSFT, TSLA)..."
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                className="w-full bg-surface pl-12 pr-4 py-4 text-lg font-bold uppercase tracking-widest border-none focus:ring-2 focus:ring-primary rounded-sm shadow-inner"
              />
            </div>
            <button 
              type="submit"
              disabled={isSearching}
              className="px-8 bg-primary text-white font-bold uppercase tracking-widest hover:bg-primary-dim transition-colors rounded-sm flex items-center gap-2 disabled:opacity-50"
            >
              {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Discover'}
            </button>
          </form>

          <AnimatePresence>
            {showResults && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-8 pt-8 border-t border-outline-variant/10 grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {/* Discovery Info */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-outline mb-2">Ticker Intelligence</h3>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-surface flex items-center justify-center rounded-sm border border-outline-variant/20">
                        <span className="text-2xl font-black">{ticker.toUpperCase()}</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">{companyName}</h4>
                        <p className="text-sm text-on-surface-variant">NASDAQ • Technology • Large Cap</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-surface rounded-sm border border-outline-variant/10">
                      <p className="text-[10px] font-bold uppercase text-outline mb-1">Price</p>
                      <p className="text-lg font-bold">$182.45</p>
                    </div>
                    <div className="p-4 bg-surface rounded-sm border border-outline-variant/10">
                      <p className="text-[10px] font-bold uppercase text-outline mb-1">Trust Status</p>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm bg-error-container/20 text-error border border-error/20">
                        New Coverage
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI Insights */}
                <div className="bg-surface p-6 rounded-sm border border-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Brain className="w-24 h-24" />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Brain className="w-4 h-4 text-primary" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">AI First Look</h3>
                    {isLoadingAI && <Loader2 className="w-3 h-3 animate-spin ml-auto" />}
                  </div>

                  {isLoadingAI ? (
                    <div className="space-y-4 animate-pulse">
                      <div className="h-4 bg-surface-container-high rounded w-3/4"></div>
                      <div className="h-4 bg-surface-container-high rounded w-1/2"></div>
                      <div className="h-20 bg-surface-container-high rounded w-full"></div>
                    </div>
                  ) : aiData ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-tertiary">
                            <TrendingUp className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase">Bull Case</span>
                          </div>
                          <p className="text-xs leading-relaxed text-on-surface-variant">{aiData.bullCase}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-error">
                            <TrendingDown className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase">Bear Case</span>
                          </div>
                          <p className="text-xs leading-relaxed text-on-surface-variant">{aiData.bearCase}</p>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-outline-variant/10">
                        <span className="text-[10px] font-bold uppercase text-outline block mb-2">Key Catalysts</span>
                        <ul className="space-y-2">
                          {aiData.catalysts.map((c, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-on-surface-variant">
                              <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-outline italic">Enter a ticker to generate AI insights...</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Templates & Config */}
        {showResults && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Framework Selection */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-widest">Select Research Framework</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTemplate(t.id)}
                    className={`p-6 text-left rounded-sm border transition-all ${
                      selectedTemplate === t.id 
                        ? 'bg-primary/5 border-primary ring-1 ring-primary shadow-md' 
                        : 'bg-surface border-outline-variant/20 hover:border-primary/50'
                    }`}
                  >
                    <t.icon className={`w-8 h-8 mb-4 ${selectedTemplate === t.id ? 'text-primary' : 'text-outline'}`} />
                    <h4 className="font-bold text-sm mb-2">{t.label}</h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">{t.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Data Ingestion */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-widest">Data Ingestion</h3>
              </div>
              <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-outline">Primary Source</label>
                  <select className="w-full bg-surface border-outline-variant/20 rounded-sm text-xs py-2">
                    <option>SEC EDGAR (Direct API)</option>
                    <option>Bloomberg Terminal (CSV)</option>
                    <option>Manual Entry / Spreadsheet</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-outline">Analyst Assignment</label>
                  <div className="flex items-center gap-2 p-2 bg-surface rounded-sm border border-outline-variant/10">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold">SM</div>
                    <span className="text-xs">samudramantha1984@gmail.com</span>
                  </div>
                </div>
                <button 
                  onClick={() => onStartAnalysis(ticker, companyName)}
                  className="w-full mt-4 py-4 bg-slate-900 text-white font-bold uppercase tracking-widest hover:bg-black transition-colors rounded-sm flex items-center justify-center gap-2 group"
                >
                  Initialize Coverage
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recent Activity / Drafts */}
        {!showResults && (
          <div className="pt-12 border-t border-outline-variant/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-outline" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-outline">Recent Drafts</h3>
              </div>
              <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { t: 'NVDA', n: 'NVIDIA Corp.', d: '2 hours ago' },
                { t: 'AMD', n: 'Advanced Micro Devices', d: 'Yesterday' },
                { t: 'META', n: 'Meta Platforms Inc.', d: '3 days ago' },
                { t: 'NFLX', n: 'Netflix, Inc.', d: 'Last week' },
              ].map((draft, i) => (
                <div key={i} className="p-4 bg-surface-container-low rounded-sm border border-outline-variant/10 hover:border-primary/30 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-black group-hover:text-primary transition-colors">{draft.t}</span>
                    <span className="text-[9px] font-bold text-outline uppercase">{draft.d}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant truncate">{draft.n}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
