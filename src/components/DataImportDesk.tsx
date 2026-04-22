import React, { useState } from 'react';
import { Upload, Database, FileText, CheckCircle2, AlertCircle, ArrowRight, Download, RefreshCw, Search, History, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DataImportDesk() {
  const [importSource, setImportSource] = useState<'csv' | 'api' | 'manual'>('csv');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpload = () => {
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        setIsComplete(true);
      }
    }, 100);
  };

  const sources = [
    { id: 'csv', name: 'Bulk CSV / Excel', icon: FileText, description: 'Import multiple tickers via master spreadsheet' },
    { id: 'api', name: 'Direct API Sync', icon: Database, description: 'Connect to Bloomberg, FactSet, or Refinitiv' },
    { id: 'manual', name: 'Manual Override', icon: ArrowRight, description: 'Adjust specific line items for proprietary models' },
  ];

  const recentImports = [
    { ticker: 'NVDA', date: '2024-04-15', status: 'Verified', points: 142 },
    { ticker: 'AAPL', date: '2024-04-14', status: 'Needs Review', points: 89 },
    { ticker: 'MSFT', date: '2024-04-12', status: 'Verified', points: 210 },
  ];

  return (
    <div className="flex-1 flex flex-col bg-surface overflow-y-auto no-scrollbar p-8">
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Upload className="text-white w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Data Operations</span>
            </div>
            <h2 className="text-4xl font-extrabold headline tracking-tight">Data Import Desk</h2>
            <p className="text-on-surface-variant max-w-xl">
              Centralized hub for financial data ingestion. Sync historicals, consensus estimates, and proprietary model overrides across your entire coverage universe.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type="text" 
                placeholder="Search import history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
              />
            </div>
            <button className="p-2 bg-surface-container-low border border-outline-variant/20 rounded-lg hover:bg-surface-container-high transition-colors">
              <History className="w-5 h-5 text-on-surface-variant" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Left Column: Source Selection & History */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Ingestion Sources</h4>
              <div className="space-y-3">
                {sources.map((source) => (
                  <button
                    key={source.id}
                    onClick={() => {
                      setImportSource(source.id as any);
                      setIsComplete(false);
                    }}
                    className={`w-full p-4 rounded-xl border text-left transition-all group ${
                      importSource === source.id 
                        ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' 
                        : 'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <source.icon className={`w-5 h-5 ${importSource === source.id ? 'text-on-primary' : 'text-primary'}`} />
                      <span className="font-bold text-sm">{source.name}</span>
                    </div>
                    <p className={`text-[10px] leading-tight ${importSource === source.id ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                      {source.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant mb-4">Recent Activity</h4>
              <div className="space-y-4">
                {recentImports.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-surface-container-high rounded flex items-center justify-center font-bold text-xs">
                        {item.ticker}
                      </div>
                      <div>
                        <p className="text-xs font-bold">{item.ticker} Update</p>
                        <p className="text-[10px] text-on-surface-variant">{item.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-[10px] font-bold uppercase ${item.status === 'Verified' ? 'text-tertiary' : 'text-error'}`}>
                        {item.status}
                      </p>
                      <p className="text-[9px] text-on-surface-variant">{item.points} pts</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-2 text-[10px] font-bold text-primary uppercase border border-primary/20 rounded hover:bg-primary/5 transition-colors">
                View Full Audit Log
              </button>
            </div>
          </div>

          {/* Right Column: Workspace */}
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-xl min-h-[500px] flex flex-col overflow-hidden">
              <div className="p-6 bg-surface-container-low/50 border-b border-outline-variant/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <h4 className="font-bold text-sm">Active Workspace: {sources.find(s => s.id === importSource)?.name}</h4>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase">Validation:</span>
                    <span className="text-[10px] font-bold text-tertiary uppercase">Strict Mode</span>
                  </div>
                  <div className="w-[1px] h-4 bg-outline-variant/30"></div>
                  <button className="p-1.5 hover:bg-surface-container-high rounded transition-colors">
                    <Settings className="w-4 h-4 text-on-surface-variant" />
                  </button>
                </div>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center p-12">
                <AnimatePresence mode="wait">
                  {importSource === 'csv' && (
                    <motion.div 
                      key="csv-workspace"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="max-w-md w-full text-center"
                    >
                      {!isUploading && !isComplete && (
                        <div className="space-y-8">
                          <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-all"></div>
                            <div className="relative w-24 h-24 bg-surface-container-low rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-outline-variant group-hover:border-primary transition-colors">
                              <FileText className="w-10 h-10 text-outline group-hover:text-primary transition-colors" />
                            </div>
                          </div>
                          <div>
                            <h5 className="font-bold text-xl mb-2">Bulk Spreadsheet Ingestion</h5>
                            <p className="text-sm text-on-surface-variant leading-relaxed">
                              Upload your master coverage sheet. Our engine will automatically map tickers, fiscal years, and line items to the Equitex schema.
                            </p>
                          </div>
                          <div className="flex flex-col gap-4">
                            <div 
                              onClick={handleUpload}
                              className="w-full py-8 border-2 border-dashed border-outline-variant/30 rounded-xl hover:bg-primary/5 hover:border-primary/50 transition-all cursor-pointer group"
                            >
                              <Upload className="w-6 h-6 text-outline group-hover:text-primary mx-auto mb-2" />
                              <span className="text-sm font-bold text-on-surface-variant group-hover:text-primary">Click to browse or drag & drop</span>
                              <p className="text-[10px] text-on-surface-variant mt-1">Supports .csv, .xlsx, .json (Max 50MB)</p>
                            </div>
                            <button className="text-xs font-bold text-primary flex items-center justify-center gap-2 hover:underline">
                              <Download className="w-4 h-4" /> Download Master Template
                            </button>
                          </div>
                        </div>
                      )}

                      {isUploading && (
                        <div className="space-y-8 w-full">
                          <div className="relative">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                              <RefreshCw className="w-10 h-10 text-primary animate-spin" />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex justify-between items-end">
                              <div className="text-left">
                                <p className="text-sm font-bold">Processing Master Sheet...</p>
                                <p className="text-[10px] text-on-surface-variant">Mapping 1,240 data points across 42 tickers</p>
                              </div>
                              <span className="text-2xl font-black font-headline text-primary">{uploadProgress}%</span>
                            </div>
                            <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                              <motion.div 
                                className="h-full bg-primary" 
                                initial={{ width: 0 }}
                                animate={{ width: `${uploadProgress}%` }}
                              ></motion.div>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="p-3 bg-surface-container-low rounded-lg">
                              <p className="text-[9px] font-bold text-on-surface-variant uppercase">Tickers</p>
                              <p className="text-sm font-bold">42/42</p>
                            </div>
                            <div className="p-3 bg-surface-container-low rounded-lg">
                              <p className="text-[9px] font-bold text-on-surface-variant uppercase">Metrics</p>
                              <p className="text-sm font-bold">85%</p>
                            </div>
                            <div className="p-3 bg-surface-container-low rounded-lg">
                              <p className="text-[9px] font-bold text-on-surface-variant uppercase">Errors</p>
                              <p className="text-sm font-bold text-error">0</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {isComplete && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-8"
                        >
                          <div className="w-24 h-24 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="w-12 h-12 text-tertiary" />
                          </div>
                          <div>
                            <h5 className="font-bold text-2xl mb-2">Ingestion Complete</h5>
                            <p className="text-sm text-on-surface-variant">
                              Successfully updated 42 stocks in your coverage universe. All metrics have been normalized to USD.
                            </p>
                          </div>
                          <div className="bg-surface-container-low p-6 rounded-xl text-left border border-outline-variant/10">
                            <div className="flex justify-between items-center mb-4 pb-4 border-b border-outline-variant/10">
                              <span className="text-xs font-bold uppercase">Import Summary</span>
                              <span className="px-2 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded">SUCCESS</span>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between text-xs">
                                <span className="text-on-surface-variant">New Tickers Added</span>
                                <span className="font-bold">12</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-on-surface-variant">Existing Models Updated</span>
                                <span className="font-bold">30</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-on-surface-variant">Validation Conflicts</span>
                                <span className="font-bold text-tertiary">0</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-4">
                            <button 
                              onClick={() => setIsComplete(false)}
                              className="flex-1 py-3 bg-surface-container-highest text-on-surface font-bold text-sm rounded-lg hover:bg-surface-container-highest/80 transition-colors"
                            >
                              New Import
                            </button>
                            <button className="flex-1 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                              View Updated Portfolio
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {importSource === 'api' && (
                    <motion.div 
                      key="api-workspace"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8 max-w-lg w-full"
                    >
                      <div className="text-center space-y-2">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Database className="w-10 h-10 text-primary" />
                        </div>
                        <h5 className="font-bold text-xl">Institutional API Connect</h5>
                        <p className="text-sm text-on-surface-variant">Direct sync with premium financial data providers.</p>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { name: 'Bloomberg', color: 'bg-blue-600', label: 'BBG' },
                          { name: 'FactSet', color: 'bg-red-600', label: 'FDS' },
                          { name: 'Refinitiv', color: 'bg-orange-600', label: 'REF' }
                        ].map((provider) => (
                          <button key={provider.name} className="p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl hover:border-primary transition-all flex flex-col items-center gap-3 group">
                            <div className={`w-12 h-12 ${provider.color} rounded-lg flex items-center justify-center text-white font-black text-sm group-hover:scale-110 transition-transform`}>
                              {provider.label}
                            </div>
                            <span className="text-[10px] font-bold uppercase">{provider.name}</span>
                          </button>
                        ))}
                      </div>

                      <div className="p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold uppercase">Custom Endpoint</span>
                          <span className="text-[10px] font-bold text-primary">REST / GraphQL</span>
                        </div>
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="API Key / Token" 
                              className="flex-1 bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                          </div>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="https://api.your-provider.com/v1/data" 
                              className="flex-[2] bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                            <button className="flex-1 bg-primary text-on-primary font-bold text-sm rounded-lg">Test Connection</button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {importSource === 'manual' && (
                    <motion.div 
                      key="manual-workspace"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full space-y-6"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h5 className="font-bold text-lg">Manual Model Overrides</h5>
                          <p className="text-xs text-on-surface-variant">Directly adjust core metrics for proprietary analysis.</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-1.5 bg-surface-container-high text-[10px] font-bold uppercase rounded">Clear All</button>
                          <button className="px-3 py-1.5 bg-primary text-on-primary text-[10px] font-bold uppercase rounded">Save Draft</button>
                        </div>
                      </div>

                      <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-hidden">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-surface-container-high/50">
                            <tr>
                              <th className="p-4 font-bold uppercase text-[10px]">Ticker</th>
                              <th className="p-4 font-bold uppercase text-[10px]">Metric</th>
                              <th className="p-4 font-bold uppercase text-[10px]">Current</th>
                              <th className="p-4 font-bold uppercase text-[10px]">Override</th>
                              <th className="p-4 font-bold uppercase text-[10px]">Source</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-outline-variant/10">
                            {[
                              { ticker: 'NVDA', metric: 'Revenue Growth', current: '45.2%', override: '48.5%', source: 'Internal' },
                              { ticker: 'AAPL', metric: 'Gross Margin', current: '44.1%', override: '45.0%', source: 'Proprietary' },
                              { ticker: 'MSFT', metric: 'WACC', current: '8.42%', override: '8.10%', source: 'Risk Adj' },
                            ].map((row, idx) => (
                              <tr key={idx} className="hover:bg-surface-container-high/30 transition-colors">
                                <td className="p-4 font-bold">{row.ticker}</td>
                                <td className="p-4 text-on-surface-variant">{row.metric}</td>
                                <td className="p-4 font-medium">{row.current}</td>
                                <td className="p-4">
                                  <input 
                                    type="text" 
                                    defaultValue={row.override} 
                                    className="w-20 bg-surface-container-lowest border border-outline-variant/20 rounded px-2 py-1 text-xs font-bold text-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                  />
                                </td>
                                <td className="p-4">
                                  <span className="px-2 py-0.5 bg-surface-container-highest text-[9px] font-bold rounded uppercase">{row.source}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="p-4 bg-tertiary/5 border border-tertiary/10 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-tertiary mt-0.5" />
                        <p className="text-[10px] text-on-surface-variant leading-relaxed">
                          Manual overrides will persist until the next scheduled API sync. To make them permanent, toggle the "Lock Proprietary Data" switch in Settings.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
