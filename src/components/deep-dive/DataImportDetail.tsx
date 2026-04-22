import React, { useState } from 'react';
import { Stock } from '../../types';
import { Upload, Database, Link as LinkIcon, FileText, CheckCircle2, AlertCircle, ArrowRight, Download, RefreshCw } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function DataImportDetail({ stock }: SubViewProps) {
  const [importSource, setImportSource] = useState<'csv' | 'api' | 'manual'>('csv');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        setIsComplete(true);
      }
    }, 200);
  };

  const sources = [
    { id: 'csv', name: 'CSV / Excel', icon: FileText, description: 'Upload historical financial statements' },
    { id: 'api', name: 'API Connect', icon: Database, description: 'Sync with Bloomberg, Reuters, or Yahoo Finance' },
    { id: 'manual', name: 'Manual Entry', icon: ArrowRight, description: 'Key in specific line items manually' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Upload className="text-primary w-5 h-5" />
          </div>
          <h3 className="font-headline font-bold text-2xl tracking-tight">Data Ingestion Engine</h3>
        </div>
        <p className="text-sm text-on-surface-variant max-w-2xl">
          Import financial data to override default consensus estimates. Supports automated syncing with major financial providers or manual CSV uploads for proprietary models.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Source Selection */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-on-surface-variant mb-4">Select Source</h4>
          {sources.map((source) => (
            <button
              key={source.id}
              onClick={() => setImportSource(source.id as any)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                importSource === source.id 
                  ? 'bg-primary/5 border-primary ring-1 ring-primary' 
                  : 'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-1">
                <source.icon className={`w-5 h-5 ${importSource === source.id ? 'text-primary' : 'text-on-surface-variant'}`} />
                <span className={`font-bold text-sm ${importSource === source.id ? 'text-primary' : 'text-on-surface'}`}>{source.name}</span>
              </div>
              <p className="text-[10px] text-on-surface-variant font-medium leading-tight">{source.description}</p>
            </button>
          ))}

          <div className="mt-8 p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-tertiary" />
              <span className="text-[10px] font-bold uppercase text-tertiary">Data Integrity</span>
            </div>
            <p className="text-[10px] text-on-surface-variant leading-relaxed">
              Imported data will be validated against SEC filings. Discrepancies exceeding 5% will trigger a manual review flag.
            </p>
          </div>
        </div>

        {/* Import Workspace */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm min-h-[400px] flex flex-col">
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
              <h4 className="font-bold text-sm">Import Workspace: {sources.find(s => s.id === importSource)?.name}</h4>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Status:</span>
                <span className={`text-[10px] font-bold uppercase ${isComplete ? 'text-tertiary' : 'text-primary'}`}>
                  {isComplete ? 'Ready' : 'Idle'}
                </span>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
              {importSource === 'csv' && (
                <div className="max-w-md w-full">
                  {!isUploading && !isComplete && (
                    <div className="space-y-6">
                      <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-outline-variant">
                        <FileText className="w-8 h-8 text-outline" />
                      </div>
                      <div>
                        <h5 className="font-bold text-lg mb-1">Upload Financial Statements</h5>
                        <p className="text-xs text-on-surface-variant">Drag and drop your .csv or .xlsx files here</p>
                      </div>
                      <div className="flex flex-col gap-3">
                        <button 
                          onClick={handleUpload}
                          className="w-full py-3 bg-primary text-on-primary font-bold text-sm rounded-sm hover:bg-primary/90 transition-colors"
                        >
                          Browse Files
                        </button>
                        <button className="text-[10px] font-bold text-on-surface-variant uppercase hover:text-primary transition-colors flex items-center justify-center gap-1">
                          <Download className="w-3 h-3" /> Download Template
                        </button>
                      </div>
                    </div>
                  )}

                  {isUploading && (
                    <div className="space-y-6 w-full">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                        <RefreshCw className="w-8 h-8 text-primary animate-spin" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span>Parsing Data...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-300" 
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-[10px] text-on-surface-variant italic">Mapping columns to internal schema...</p>
                    </div>
                  )}

                  {isComplete && (
                    <div className="space-y-6">
                      <div className="w-20 h-20 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-tertiary" />
                      </div>
                      <div>
                        <h5 className="font-bold text-lg mb-1">Import Successful</h5>
                        <p className="text-xs text-on-surface-variant">142 data points mapped and verified for {stock.ticker}</p>
                      </div>
                      <div className="bg-surface-container-low p-4 rounded-lg text-left border border-outline-variant/10">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold uppercase">Summary</span>
                          <span className="text-[10px] font-bold text-tertiary">MATCHED</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-on-surface-variant">Income Statement</span>
                            <span className="font-bold">2019-2023</span>
                          </div>
                          <div className="flex justify-between text-[10px]">
                            <span className="text-on-surface-variant">Balance Sheet</span>
                            <span className="font-bold">2019-2023</span>
                          </div>
                          <div className="flex justify-between text-[10px]">
                            <span className="text-on-surface-variant">Cash Flow</span>
                            <span className="font-bold">2019-2023</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsComplete(false)}
                        className="w-full py-3 bg-surface-container-highest text-on-surface font-bold text-sm rounded-sm hover:bg-surface-container-highest/80 transition-colors"
                      >
                        Import Another File
                      </button>
                    </div>
                  )}
                </div>
              )}

              {importSource === 'api' && (
                <div className="space-y-6 max-w-md">
                  <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto">
                    <Database className="w-8 h-8 text-outline" />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg mb-1">Connect to Data Provider</h5>
                    <p className="text-xs text-on-surface-variant">Sync real-time fundamentals and analyst estimates</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-3 bg-surface-container-low border border-outline-variant/20 rounded-lg hover:border-primary transition-all flex flex-col items-center gap-2">
                      <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">Y!</div>
                      <span className="text-[10px] font-bold">Yahoo Finance</span>
                    </button>
                    <button className="p-3 bg-surface-container-low border border-outline-variant/20 rounded-lg hover:border-primary transition-all flex flex-col items-center gap-2">
                      <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-xs">A</div>
                      <span className="text-[10px] font-bold">AlphaVantage</span>
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-outline-variant/20"></div>
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase font-bold">
                      <span className="bg-surface-container-lowest px-2 text-on-surface-variant">Or use custom endpoint</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="https://api.provider.com/v1/..." 
                      className="flex-1 bg-surface-container-low border border-outline-variant/20 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button className="px-4 py-2 bg-primary text-on-primary font-bold text-xs rounded">Connect</button>
                  </div>
                </div>
              )}

              {importSource === 'manual' && (
                <div className="w-full max-w-2xl space-y-6">
                  <div className="flex justify-between items-center">
                    <h5 className="font-bold text-sm">Manual Line Item Entry</h5>
                    <button className="text-[10px] font-bold text-primary uppercase hover:underline">Add Row +</button>
                  </div>
                  <div className="overflow-hidden rounded-lg border border-outline-variant/10">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-surface-container-low">
                        <tr>
                          <th className="p-3 font-bold uppercase text-[10px]">Metric</th>
                          <th className="p-3 font-bold uppercase text-[10px]">FY2023</th>
                          <th className="p-3 font-bold uppercase text-[10px]">FY2022</th>
                          <th className="p-3 font-bold uppercase text-[10px]">FY2021</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {[
                          { name: 'Revenue (M)', v1: '60,922', v2: '26,974', v3: '26,914' },
                          { name: 'Gross Profit (M)', v1: '44,301', v2: '15,356', v3: '17,475' },
                          { name: 'Operating Income (M)', v1: '32,972', v2: '4,224', v3: '10,041' },
                          { name: 'Net Income (M)', v1: '29,760', v2: '4,368', v3: '9,752' },
                        ].map((row, idx) => (
                          <tr key={idx} className="hover:bg-surface-container-low/50 transition-colors">
                            <td className="p-3 font-medium text-on-surface-variant">{row.name}</td>
                            <td className="p-3"><input type="text" defaultValue={row.v1} className="w-full bg-transparent border-b border-transparent focus:border-primary focus:outline-none font-bold" /></td>
                            <td className="p-3"><input type="text" defaultValue={row.v2} className="w-full bg-transparent border-b border-transparent focus:border-primary focus:outline-none font-bold" /></td>
                            <td className="p-3"><input type="text" defaultValue={row.v3} className="w-full bg-transparent border-b border-transparent focus:border-primary focus:outline-none font-bold" /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-end">
                    <button className="px-6 py-2 bg-primary text-on-primary font-bold text-sm rounded-sm">Save Changes</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
