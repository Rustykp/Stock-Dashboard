import React from 'react';
import { Stock } from '../../types';
import { Lightbulb, AlertTriangle, Target, Zap, Shield, ArrowUpRight, ArrowDownRight, TrendingUp, ArrowRight } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function ThesisDetail({ stock }: SubViewProps) {
  const navigateToGrowthDrivers = () => {
    window.dispatchEvent(new CustomEvent('navigate-subview', { detail: 'growth-drivers' }));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Executive Summary */}
      <div className="bg-primary text-on-primary p-8 rounded-xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Lightbulb className="w-32 h-32" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-tertiary-fixed" />
            <span className="text-xs font-bold uppercase tracking-widest text-tertiary-fixed">High Conviction Thesis</span>
          </div>
          <h3 className="text-3xl font-extrabold font-headline mb-6 tracking-tight">The AI Infrastructure Supercycle</h3>
          <p className="text-lg leading-relaxed opacity-90 font-medium">
            {stock.name} is the primary beneficiary of the generational shift towards accelerated computing. We believe the market is still underestimating the duration and magnitude of the data center build-out required for sovereign AI and enterprise integration.
          </p>
          <div className="mt-8">
            <button 
              onClick={navigateToGrowthDrivers}
              className="px-6 py-3 bg-tertiary text-on-tertiary font-bold text-sm rounded-sm flex items-center gap-2 shadow-lg shadow-tertiary/20 hover:scale-105 transition-transform"
            >
              <TrendingUp className="w-4 h-4" />
              Analyze Growth Drivers
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bull Case */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <ArrowUpRight className="text-tertiary w-6 h-6" />
            <h3 className="font-headline font-bold text-xl">Bull Case Scenarios</h3>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-tertiary/10 rounded flex items-center justify-center shrink-0">
                <Zap className="text-tertiary w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold mb-1">Hyperscaler Capex Expansion</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">Cloud providers increase AI budgets by another 25% in FY25, leading to sustained backlog growth and pricing power.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-tertiary/10 rounded flex items-center justify-center shrink-0">
                <Target className="text-tertiary w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold mb-1">Software Monetization</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">CUDA software ecosystem begins contributing meaningful high-margin recurring revenue, decoupling growth from hardware cycles.</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-tertiary/5 rounded-lg border border-tertiary/10">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold">Bull Target Price</span>
                <span className="text-lg font-extrabold text-tertiary">$1,150.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bear Case */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <ArrowDownRight className="text-error w-6 h-6" />
            <h3 className="font-headline font-bold text-xl">Bear Case Scenarios</h3>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-error/10 rounded flex items-center justify-center shrink-0">
                <AlertTriangle className="text-error w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold mb-1">Inventory Digestion</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">A "digestion period" in 2026 where hyperscalers slow orders to integrate existing capacity, leading to a sharp revenue contraction.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-error/10 rounded flex items-center justify-center shrink-0">
                <AlertTriangle className="text-error w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold mb-1">ASIC Competition</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">Internal chip development by Google/Amazon/Meta reaches performance parity for specific workloads, eroding {stock.ticker}'s market share.</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-error/5 rounded-lg border border-error/10">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold">Bear Target Price</span>
                <span className="text-lg font-extrabold text-error">$680.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Catalyst Timeline */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm">
        <h3 className="font-headline font-bold text-xl mb-8">Key Catalyst Timeline</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-outline-variant/20"></div>
          <div className="space-y-10">
            <div className="relative pl-12">
              <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-tertiary rounded-full ring-4 ring-surface"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <h4 className="text-sm font-bold">Next-Gen Architecture Launch (Blackwell)</h4>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container-low px-2 py-1 rounded">Q3 2024</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1">Expected to drive another wave of upgrade demand from Tier-1 cloud providers.</p>
            </div>
            <div className="relative pl-12">
              <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-tertiary rounded-full ring-4 ring-surface"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <h4 className="text-sm font-bold">Annual Developer Conference (GTC)</h4>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container-low px-2 py-1 rounded">Q1 2025</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1">Software ecosystem updates and potential new enterprise partnerships.</p>
            </div>
            <div className="relative pl-12 opacity-50">
              <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-outline rounded-full ring-4 ring-surface"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <h4 className="text-sm font-bold">Sovereign AI Infrastructure Deals</h4>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container-low px-2 py-1 rounded">Ongoing</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1">Government-level contracts for national AI data centers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
