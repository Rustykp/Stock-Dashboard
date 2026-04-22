import React from 'react';
import { Stock } from '../../types';
import { TrendingUp, Target, Globe, Zap, ArrowRight, Info, BarChart } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function GrowthDriversDetail({ stock }: SubViewProps) {
  const drivers = [
    {
      name: 'Data Center AI (H100/B200)',
      contribution: 8.5,
      tam: '$250B',
      marketShare: '82%',
      growth: '45% YoY',
      description: 'Primary driver fueled by hyperscaler capex and enterprise AI adoption.',
      color: 'bg-tertiary'
    },
    {
      name: 'Cloud Software & CUDA Ecosystem',
      contribution: 2.2,
      tam: '$80B',
      marketShare: '65%',
      growth: '18% YoY',
      description: 'High-margin recurring revenue from enterprise software licenses and developer tools.',
      color: 'bg-tertiary/70'
    },
    {
      name: 'Automotive & Robotics',
      contribution: 1.1,
      tam: '$45B',
      marketShare: '15%',
      growth: '32% YoY',
      description: 'Emerging segment focused on autonomous driving systems and industrial automation.',
      color: 'bg-tertiary/40'
    },
    {
      name: 'Gaming & Pro Visualization',
      contribution: 0.2,
      tam: '$35B',
      marketShare: '72%',
      growth: '4% YoY',
      description: 'Mature segment providing stable cash flows but limited growth contribution.',
      color: 'bg-tertiary/20'
    }
  ];

  const totalGrowth = drivers.reduce((acc, d) => acc + d.contribution, 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Growth SOTP Header */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="text-tertiary w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-2xl tracking-tight">Growth SOTP Breakdown</h3>
              <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Decomposition of 5Y Revenue CAGR</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Aggregate CAGR</span>
            <span className="text-4xl font-extrabold font-headline text-tertiary">{totalGrowth.toFixed(1)}%</span>
          </div>
        </div>

        {/* Visual Stacked Bar */}
        <div className="space-y-4">
          <div className="w-full h-12 flex rounded-lg overflow-hidden shadow-inner bg-surface-container">
            {drivers.map((driver, idx) => (
              <div 
                key={idx}
                className={`${driver.color} h-full transition-all hover:brightness-110 relative group cursor-help`}
                style={{ width: `${(driver.contribution / totalGrowth) * 100}%` }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-bold text-white drop-shadow-md">{driver.contribution}%</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-6 justify-center">
            {drivers.map((driver, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-sm ${driver.color}`}></div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">{driver.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Driver Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {drivers.map((driver, idx) => (
          <div key={idx} className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm hover:ring-2 hover:ring-tertiary/20 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${driver.color} flex items-center justify-center text-white`}>
                  {idx === 0 ? <Zap className="w-5 h-5" /> : idx === 1 ? <Globe className="w-5 h-5" /> : idx === 2 ? <Target className="w-5 h-5" /> : <BarChart className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{driver.name}</h4>
                  <p className="text-[10px] font-bold text-tertiary uppercase tracking-wider">+{driver.contribution}% Contribution</p>
                </div>
              </div>
              <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors opacity-0 group-hover:opacity-100">
                <Info className="w-4 h-4 text-outline" />
              </button>
            </div>
            
            <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
              {driver.description}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant/10">
              <div>
                <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-1">TAM</p>
                <p className="text-xs font-bold">{driver.tam}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-1">Mkt Share</p>
                <p className="text-xs font-bold">{driver.marketShare}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-on-surface-variant uppercase mb-1">Segment Growth</p>
                <p className="text-xs font-bold text-tertiary">{driver.growth}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Roadmap */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <TrendingUp className="w-32 h-32 text-tertiary" />
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-headline font-bold text-xl flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-tertiary" />
                Growth Catalyst Roadmap
              </h3>
              <p className="text-xs text-on-surface-variant mt-1 max-w-2xl">
                This timeline tracks upcoming product launches and market milestones that are expected to validate the growth assumptions in our DCF model. Each event serves as a "checkpoint" for the projected revenue CAGR.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-tertiary/5 border border-tertiary/10 rounded text-[10px] font-bold text-tertiary uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              Valuation Sensitivity: High
            </div>
          </div>

          <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-variant/20">
            {[
              { 
                date: 'Q3 2024', 
                event: 'Blackwell Architecture Ramp', 
                impact: 'High', 
                status: 'On Track',
                driver: 'Data Center AI',
                description: 'Mass production of B200 chips begins. Critical for maintaining 80%+ market share against emerging ASIC competition.'
              },
              { 
                date: 'Q1 2025', 
                event: 'Sovereign AI Cloud Partnerships', 
                impact: 'Medium', 
                status: 'Strategic',
                driver: 'Cloud Software',
                description: 'Expansion of national AI infrastructure deals in EMEA and APAC regions, diversifying revenue away from US hyperscalers.'
              },
              { 
                date: 'H2 2025', 
                event: 'Next-Gen Networking (Spectrum-X)', 
                impact: 'High', 
                status: 'R&D Phase',
                driver: 'Data Center AI',
                description: 'Launch of Ethernet-based AI networking fabric. Expected to double the addressable networking market for AI clusters.'
              }
            ].map((item, idx) => (
              <div key={idx} className="relative pl-10 group/item">
                <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-surface-container-lowest border-2 border-tertiary flex items-center justify-center z-10 group-hover/item:scale-110 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-tertiary"></div>
                </div>
                <div className="p-5 bg-surface-container-low rounded-lg border border-outline-variant/5 hover:border-tertiary/20 transition-all hover:shadow-md">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest">{item.date}</span>
                        <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase">{item.driver}</span>
                      </div>
                      <h5 className="text-base font-bold text-on-surface">{item.event}</h5>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-tertiary/10 text-tertiary text-[9px] font-bold rounded uppercase border border-tertiary/10">Impact: {item.impact}</span>
                      <span className="px-2 py-1 bg-surface-container-highest/50 text-on-surface-variant text-[9px] font-bold rounded uppercase border border-outline-variant/10">{item.status}</span>
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
