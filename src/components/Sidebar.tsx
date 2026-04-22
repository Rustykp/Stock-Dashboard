import React from 'react';
import { LayoutGrid, BarChart3, Upload, Activity, HelpCircle, Settings, Plus, Landmark } from 'lucide-react';
import { Screen } from '../types';

interface SidebarProps {
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function Sidebar({ activeScreen, onScreenChange }: SidebarProps) {
  const navItems = [
    { id: 'portfolio' as Screen, label: 'Portfolio', icon: LayoutGrid },
    { id: 'market-analysis' as Screen, label: 'Market Analysis', icon: BarChart3 },
    { id: 'data-import' as Screen, label: 'Data Import', icon: Upload },
    { id: 'diagnostics' as Screen, label: 'Diagnostics', icon: Activity },
  ];

  return (
    <aside className="bg-slate-100 dark:bg-slate-950 flex flex-col h-screen py-4 px-3 space-y-2 w-64 shrink-0 transition-all duration-200 border-r border-transparent">
      <div className="px-3 py-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <Landmark className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-slate-50 font-headline leading-tight">Equitex Pro</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Institutional Grade</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 transition-all duration-200 rounded-sm ${
              activeScreen === item.id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 font-medium shadow-sm scale-98'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeScreen === item.id ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 space-y-1">
        <button 
          onClick={() => onScreenChange('new-analysis')}
          className={`w-full mb-4 py-2 px-4 text-sm font-bold rounded-sm flex items-center justify-center gap-2 transition-colors ${
            activeScreen === 'new-analysis' 
              ? 'bg-primary-dim text-white' 
              : 'bg-primary text-white hover:bg-primary-dim'
          }`}
        >
          <Plus className="w-4 h-4" />
          New Analysis
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 transition-colors duration-200">
          <HelpCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Support</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 transition-colors duration-200">
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
}
