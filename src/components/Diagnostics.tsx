import React from 'react';
import { Search, Bell, Settings, Verified, History, AlertTriangle, Timer, User, LineChart, ClipboardCheck, Database, Activity, Plus } from 'lucide-react';

export default function Diagnostics() {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-surface overflow-hidden">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-6 h-14 bg-slate-50 dark:bg-slate-900 flex-shrink-0">
        <div className="flex items-center space-x-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-outline">
              <Search className="w-4.5 h-4.5" />
            </span>
            <input
              className="bg-surface-container-low border-none text-sm rounded-sm pl-10 pr-4 py-1.5 w-64 focus:ring-1 focus:ring-primary"
              placeholder="Search tickers, analysts..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center px-3 py-1 bg-surface-container-high rounded-sm">
            <Verified className="text-tertiary mr-2 w-4 h-4 fill-current" />
            <span className="text-xs font-bold text-slate-700 tracking-tight">Verified Analyst</span>
          </div>
          <button className="text-slate-500 hover:text-slate-900 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="text-slate-500 hover:text-slate-900 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
            <img
              alt="Analyst Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRDAGwN71C4ZvWap40-TOQlyaXVyhHm6-x_V9_vccaEi4LJIgmsKREJ-e0bASEVU-oD8MLfPnJMu_VWjnr9apjmDiD1kciKS6IZiZ7IkEVW0Egmru22gb_Y125UEWv0zdDUZKsfyXCJF_0-rjFvUnQ_8fXGbUM5tGJNxc4NmxSZIJQdSF1cRZKif_gB82RJhktdFYxIbU7dcP6mSM2PyPVNZFfYvEz9iLpa5VwP-hCv1S00jU2wKRoSttkWlDRTtkl2x4DOvyIWO_L"
            />
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header Section */}
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-extrabold font-headline text-on-background tracking-tight">Diagnostics & Health</h2>
              <p className="text-on-surface-variant font-medium mt-1">Operational Audit & Review Queue</p>
            </div>
            <div className="flex space-x-3">
              <div className="px-4 py-2 bg-surface-container-low flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-outline tracking-widest">System Integrity</span>
                <span className="text-sm font-bold text-tertiary">OPTIMAL</span>
              </div>
            </div>
          </div>

          {/* Main Diagnostic Grid (Bento Style) */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Panel: Stale Data Feed */}
            <div className="col-span-12 lg:col-span-5 flex flex-col">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="font-headline font-bold text-sm uppercase tracking-wider text-on-surface flex items-center">
                  <History className="text-error mr-2 w-4.5 h-4.5" />
                  Stale Data Feed
                </h3>
                <span className="text-[10px] bg-error/10 text-error px-2 py-0.5 font-bold uppercase">12 Critical</span>
              </div>
              <div className="bg-surface-container-lowest rounded-xl flex-1 overflow-hidden">
                <div className="divide-y divide-surface-container-low">
                  {/* Stale Item 1 */}
                  <div className="p-4 hover:bg-surface-container-low transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-headline font-extrabold text-lg tracking-tight">AAPL</span>
                        <span className="text-xs text-on-surface-variant ml-2">Apple Inc.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-error text-on-error font-bold rounded-sm uppercase">Stale: 94D</span>
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant space-x-4">
                      <span className="flex items-center"><History className="w-3.5 h-3.5 mr-1" /> Q3 Reporting Overdue</span>
                      <span className="flex items-center"><ClipboardCheck className="w-3.5 h-3.5 mr-1" /> Appx. D Violation</span>
                    </div>
                  </div>
                  {/* Stale Item 2 */}
                  <div className="p-4 hover:bg-surface-container-low transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-headline font-extrabold text-lg tracking-tight">TSLA</span>
                        <span className="text-xs text-on-surface-variant ml-2">Tesla, Inc.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-800 font-bold rounded-sm uppercase">Review Expired</span>
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant space-x-4">
                      <span className="flex items-center"><Timer className="w-3.5 h-3.5 mr-1" /> 180-Day Cycle End</span>
                      <span className="flex items-center"><User className="w-3.5 h-3.5 mr-1" /> Analyst: M. Chen</span>
                    </div>
                  </div>
                  {/* Stale Item 3 */}
                  <div className="p-4 hover:bg-surface-container-low transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-headline font-extrabold text-lg tracking-tight">NVDA</span>
                        <span className="text-xs text-on-surface-variant ml-2">NVIDIA Corp.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-error text-on-error font-bold rounded-sm uppercase">Thesis Expired</span>
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant space-x-4">
                      <span className="flex items-center"><AlertTriangle className="w-3.5 h-3.5 mr-1" /> Structural Shift Flagged</span>
                      <span className="flex items-center"><LineChart className="w-3.5 h-3.5 mr-1" /> Level 2 Alert</span>
                    </div>
                  </div>
                  {/* Stale Item 4 */}
                  <div className="p-4 hover:bg-surface-container-low transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-headline font-extrabold text-lg tracking-tight">MSFT</span>
                        <span className="text-xs text-on-surface-variant ml-2">Microsoft</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-800 font-bold rounded-sm uppercase">Pending Data</span>
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant space-x-4">
                      <span className="flex items-center"><LineChart className="w-3.5 h-3.5 mr-1" /> Segment Breakdown Missing</span>
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 text-xs font-bold text-primary hover:bg-primary/5 transition-colors uppercase tracking-widest border-t border-surface-container-low">
                  View All Stale Assets (42)
                </button>
              </div>
            </div>
            {/* Right Panel: Review Queue */}
            <div className="col-span-12 lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="font-headline font-bold text-sm uppercase tracking-wider text-on-surface flex items-center">
                  <ClipboardCheck className="text-tertiary mr-2 w-4.5 h-4.5" />
                  Review Queue
                </h3>
                <div className="flex space-x-2">
                  <span className="text-[10px] bg-surface-container-high text-on-surface-variant px-2 py-0.5 font-bold uppercase">Sort: Priority</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl flex-1 overflow-hidden flex flex-col">
                <div className="bg-primary text-on-primary px-4 py-3 flex justify-between items-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest">Active Flags</span>
                  <span className="text-[11px] font-medium opacity-80">Last synced: 2m ago</span>
                </div>
                <div className="overflow-y-auto flex-1">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low text-[10px] font-bold text-outline uppercase tracking-wider">
                        <th className="px-4 py-2">Asset</th>
                        <th className="px-4 py-2">Flag Reason</th>
                        <th className="px-4 py-2">Indicator</th>
                        <th className="px-4 py-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-low">
                      <tr className="hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-headline font-bold text-on-surface">META</div>
                          <div className="text-[10px] text-on-surface-variant">Social Media</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-xs font-medium text-error">Thesis Breach</span>
                          <div className="text-[10px] text-on-surface-variant mt-1">CAPEX spike &gt; 15%</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div className="h-full bg-error w-[85%]"></div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button className="text-primary hover:underline text-xs font-bold uppercase tracking-tight">Audit</button>
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low/20 hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-headline font-bold text-on-surface">GOOGL</div>
                          <div className="text-[10px] text-on-surface-variant">Technology</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-xs font-medium text-amber-700">Needs Review</span>
                          <div className="text-[10px] text-on-surface-variant mt-1">Regulatory filing update</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 w-[40%]"></div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button className="text-primary hover:underline text-xs font-bold uppercase tracking-tight">Audit</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-headline font-bold text-on-surface">AMZN</div>
                          <div className="text-[10px] text-on-surface-variant">Retail / Cloud</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-xs font-medium text-error">Thesis Breach</span>
                          <div className="text-[10px] text-on-surface-variant mt-1">Margin compression</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div className="h-full bg-error w-[92%]"></div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button className="text-primary hover:underline text-xs font-bold uppercase tracking-tight">Audit</button>
                        </td>
                      </tr>
                      <tr className="bg-surface-container-low/20 hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="font-headline font-bold text-on-surface">BRK.B</div>
                          <div className="text-[10px] text-on-surface-variant">Financials</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-xs font-medium text-amber-700">Needs Review</span>
                          <div className="text-[10px] text-on-surface-variant mt-1">Annual report drift</div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 w-[25%]"></div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button className="text-primary hover:underline text-xs font-bold uppercase tracking-tight">Audit</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Global Health Metrics */}
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Metric 1 */}
            <div className="bg-surface-container-lowest p-5 rounded-xl flex items-center space-x-5">
              <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="text-tertiary w-8 h-8" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-outline uppercase tracking-widest">Total Verified</div>
                <div className="text-2xl font-extrabold font-headline text-on-surface">1,402 <span className="text-xs font-medium text-outline">/ 1,480</span></div>
                <div className="text-[10px] text-tertiary font-bold mt-1">94.7% Coverage</div>
              </div>
            </div>
            {/* Metric 2 */}
            <div className="bg-surface-container-lowest p-5 rounded-xl flex items-center space-x-5">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Database className="text-secondary w-8 h-8" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-outline uppercase tracking-widest">Last Update</div>
                <div className="text-2xl font-extrabold font-headline text-on-surface">14:02:11</div>
                <div className="text-[10px] text-on-surface-variant font-medium mt-1">Server: AWS-East-1 (Idle)</div>
              </div>
            </div>
            {/* Metric 3 */}
            <div className="bg-surface-container-lowest p-5 rounded-xl flex items-center space-x-5">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <LineChart className="text-primary w-8 h-8" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-outline uppercase tracking-widest">Analyst Logs</div>
                <div className="text-2xl font-extrabold font-headline text-on-surface">412 <span className="text-xs font-medium text-outline">today</span></div>
                <div className="text-[10px] text-on-surface-variant font-medium mt-1">Peak: 09:30 AM EST</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
