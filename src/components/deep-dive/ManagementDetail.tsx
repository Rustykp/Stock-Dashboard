import React from 'react';
import { Stock } from '../../types';
import { Users, Briefcase, GraduationCap, Gavel, Handshake, ShieldCheck } from 'lucide-react';

interface SubViewProps {
  stock: Stock;
}

export default function ManagementDetail({ stock }: SubViewProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Leadership Profile */}
      <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-tertiary/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-48 h-48 rounded-2xl overflow-hidden bg-surface-container shadow-xl ring-4 ring-surface">
            <img
              alt="CEO Professional"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxtjuqPgUFx8P4KWmxwuc7ZAfGQ_31LfDtRQUvOVqwEi_XLbJVzE9wZ5XOBlTm4qXM6LesghHuXhPta8iLbkHNRWplSYTAGvxrev1ySgzxEC2OIJE3fyHb3JLTuQ3-BqEu6D3EGcZmhq03XO-7fsKemPguyvwVia_xX5HtXtOAJPYT61yPcZavV62aslM_JkM5_IjWpuPsBYdZUUSs4sTV9m49VpF2Opc-N33VRYki1nOzIzyNDtz7YMxRwoH4DbMlFwcMG1UNkANG"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-3xl font-extrabold font-headline tracking-tight">Satya Nadella</h3>
              <span className="px-2 py-1 bg-tertiary text-white text-[10px] font-bold rounded uppercase">CEO since 2014</span>
            </div>
            <p className="text-lg font-medium text-on-surface-variant mb-6">Chairman & Chief Executive Officer</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-surface-container-low p-3 rounded-lg">
                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase mb-1">
                  <Briefcase className="w-3 h-3" /> Experience
                </div>
                <p className="text-sm font-bold">32 Years at {stock.ticker}</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg">
                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase mb-1">
                  <GraduationCap className="w-3 h-3" /> Education
                </div>
                <p className="text-sm font-bold">MS, CS (UWM)</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg">
                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase mb-1">
                  <Handshake className="w-3 h-3" /> Alignment
                </div>
                <p className="text-sm font-bold">820k Shares Owned</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg border-b-2 border-tertiary">
                <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase mb-1">
                  <ShieldCheck className="text-tertiary w-3 h-3" /> Score
                </div>
                <p className="text-sm font-bold">9.8 / 10.0</p>
              </div>
            </div>
            
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Nadella has transformed {stock.ticker} from a legacy software provider to a cloud and AI powerhouse. His "mobile-first, cloud-first" strategy has driven a 10x increase in market capitalization during his tenure. Known for a culture of "learn-it-all" rather than "know-it-all."
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Capital Allocation */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Gavel className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Capital Allocation History</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center font-bold text-tertiary">2023</div>
              <div className="flex-1">
                <h4 className="text-sm font-bold">Activision Blizzard Acquisition</h4>
                <p className="text-xs text-on-surface-variant">$68.7B - Strategic pivot to gaming & metaverse.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center font-bold text-tertiary">2018</div>
              <div className="flex-1">
                <h4 className="text-sm font-bold">GitHub Acquisition</h4>
                <p className="text-xs text-on-surface-variant">$7.5B - Securing the developer ecosystem.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center font-bold text-tertiary">2016</div>
              <div className="flex-1">
                <h4 className="text-sm font-bold">LinkedIn Acquisition</h4>
                <p className="text-xs text-on-surface-variant">$26.2B - Dominating professional networking.</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-outline-variant/10">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-on-surface-variant uppercase">Shareholder Returns</span>
              <span className="text-xs font-bold text-tertiary">Consistent Buybacks</span>
            </div>
            <div className="mt-4 h-2 w-full bg-surface-container rounded-full overflow-hidden flex">
              <div className="h-full bg-tertiary w-[40%]" title="Dividends"></div>
              <div className="h-full bg-tertiary/60 w-[45%]" title="Buybacks"></div>
              <div className="h-full bg-surface-container-highest w-[15%]" title="Reinvestment"></div>
            </div>
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-1.5 text-[10px] font-medium">
                <div className="w-2 h-2 bg-tertiary rounded-full"></div> Dividends
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-medium">
                <div className="w-2 h-2 bg-tertiary/60 rounded-full"></div> Buybacks
              </div>
            </div>
          </div>
        </div>

        {/* Board & Governance */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Users className="text-tertiary w-5 h-5" />
            <h3 className="font-headline font-bold text-lg">Board & Governance</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-surface-container-low rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold">Board Independence</span>
                <span className="text-xs font-bold text-tertiary">92%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[92%]"></div>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold">Insider Ownership</span>
                <span className="text-xs font-bold text-tertiary">1.2%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[15%]"></div>
              </div>
            </div>
            <div className="p-4 bg-surface-container-low rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold">Institutional Ownership</span>
                <span className="text-xs font-bold text-tertiary">72.4%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[72%]"></div>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-tertiary/5 rounded-lg border border-tertiary/10">
            <h4 className="text-xs font-bold uppercase mb-2">Governance Note</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Strong alignment with long-term shareholders. Executive compensation is heavily weighted towards performance-based restricted stock units (RSUs) with 3-year vesting cycles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
