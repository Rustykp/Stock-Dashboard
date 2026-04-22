import React from 'react';
import { Stock } from '../types';
import { TrendingUp, TrendingDown, Users, BarChart3, PieChart, Activity, ArrowUpRight, ArrowDownRight, MessageSquare, Share2, Globe, Zap } from 'lucide-react';

interface SentimentFlowsProps {
  stock: Stock;
}

export default function SentimentFlows({ stock }: SentimentFlowsProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Institutional Flow</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-black text-tertiary">+$428M</span>
            <span className="text-[10px] font-bold text-tertiary mb-1 flex items-center">
              <ArrowUpRight className="w-3 h-3" /> 12%
            </span>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-1">Net accumulation (Last 5D)</p>
        </div>

        <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Social Sentiment</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-black text-tertiary">78.2</span>
            <span className="text-[10px] font-bold text-tertiary mb-1 flex items-center">
              <ArrowUpRight className="w-3 h-3" /> 4.1
            </span>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-1">Bullish Bias (Scale 0-100)</p>
        </div>

        <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Options PCR</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-black text-on-surface">0.64</span>
            <span className="text-[10px] font-bold text-outline mb-1">Neutral</span>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-1">Put/Call Ratio (Volume)</p>
        </div>

        <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Retail Participation</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-black text-error">18%</span>
            <span className="text-[10px] font-bold text-error mb-1 flex items-center">
              <ArrowDownRight className="w-3 h-3" /> 2%
            </span>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-1">Estimated Retail Flow</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Institutional Positioning */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-bold uppercase tracking-widest">Institutional Accumulation/Distribution</h3>
            </div>
            <div className="flex gap-2">
              <button className="px-2 py-1 text-[10px] font-bold bg-surface-container-high rounded-sm">1M</button>
              <button className="px-2 py-1 text-[10px] font-bold bg-primary text-white rounded-sm">3M</button>
              <button className="px-2 py-1 text-[10px] font-bold bg-surface-container-high rounded-sm">YTD</button>
            </div>
          </div>

          <div className="bg-surface-container-low p-8 rounded-sm border border-outline-variant/10 h-[300px] flex items-end gap-2">
            {/* Mock Chart Bars */}
            {[40, 65, 30, 85, 45, 90, 55, 70, 40, 60, 75, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col gap-1 items-center group">
                <div 
                  className={`w-full rounded-t-sm transition-all duration-500 group-hover:opacity-80 ${h > 50 ? 'bg-tertiary' : 'bg-outline-variant'}`}
                  style={{ height: `${h}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded-sm whitespace-nowrap z-10">
                    {h > 50 ? '+' : '-'}${Math.abs(h - 50)}M
                  </div>
                </div>
                <span className="text-[8px] font-bold text-outline uppercase">W{i+1}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-outline mb-4">Top Institutional Buyers (Last Q)</h4>
              <div className="space-y-3">
                {[
                  { name: 'BlackRock Inc.', change: '+2.4M', total: '45.2M' },
                  { name: 'Vanguard Group', change: '+1.8M', total: '82.1M' },
                  { name: 'State Street Corp', change: '+0.9M', total: '31.5M' },
                ].map((inst, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-xs font-bold">{inst.name}</span>
                    <div className="text-right">
                      <span className="text-xs font-bold text-tertiary block">{inst.change}</span>
                      <span className="text-[9px] text-outline uppercase">Total: {inst.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-outline mb-4">Top Institutional Sellers (Last Q)</h4>
              <div className="space-y-3">
                {[
                  { name: 'Morgan Stanley', change: '-1.2M', total: '12.4M' },
                  { name: 'JPMorgan Chase', change: '-0.8M', total: '18.2M' },
                  { name: 'Goldman Sachs', change: '-0.4M', total: '9.1M' },
                ].map((inst, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-xs font-bold">{inst.name}</span>
                    <div className="text-right">
                      <span className="text-xs font-bold text-error block">{inst.change}</span>
                      <span className="text-[9px] text-outline uppercase">Total: {inst.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Sentiment Breakdown</h3>
          </div>

          <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/10 space-y-6">
            {/* Sentiment Meter */}
            <div className="relative pt-8 pb-4">
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden flex">
                <div className="h-full bg-tertiary" style={{ width: '65%' }} />
                <div className="h-full bg-slate-300" style={{ width: '20%' }} />
                <div className="h-full bg-error" style={{ width: '15%' }} />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[9px] font-bold text-tertiary uppercase">Bullish (65%)</span>
                <span className="text-[9px] font-bold text-outline uppercase">Neutral (20%)</span>
                <span className="text-[9px] font-bold text-error uppercase">Bearish (15%)</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-outline" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-outline">News Sentiment</h4>
              </div>
              <div className="p-4 bg-surface rounded-sm border border-outline-variant/10">
                <p className="text-xs italic text-on-surface-variant leading-relaxed">
                  "Sentiment remains robust following the Q3 earnings beat. Analysts are increasingly focused on margin expansion targets for 2026."
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="px-1.5 py-0.5 bg-tertiary/10 text-tertiary text-[9px] font-bold uppercase rounded-sm">High Confidence</span>
                  <span className="text-[9px] text-outline uppercase">Source: Reuters Intelligence</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-outline" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-outline">Social Pulse (X/Reddit)</h4>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Volume', value: 'High', trend: 'up' },
                  { label: 'Engagement', value: 'Moderate', trend: 'down' },
                  { label: 'Key Theme', value: 'AI Integration', trend: 'neutral' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-outline-variant/5">
                    <span className="text-xs text-on-surface-variant">{item.label}</span>
                    <span className="text-xs font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-primary-dim transition-colors">
              Generate AI Sentiment Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
