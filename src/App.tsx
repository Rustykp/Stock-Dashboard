import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MarketAnalysis from './components/MarketAnalysis';
import StockDeepDive from './components/StockDeepDive';
import Diagnostics from './components/Diagnostics';
import Portfolio from './components/Portfolio';
import DataImportDesk from './components/DataImportDesk';
import NewAnalysisLaunchpad from './components/NewAnalysisLaunchpad';
import { Screen, Stock } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('market-analysis');
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    setActiveScreen('stock-deep-dive');
  };

  const handleStartAnalysis = (ticker: string, name: string) => {
    // Create a skeleton stock object for the new analysis
    const newStock: Stock = {
      ticker,
      name,
      sector: 'Technology', // Default for now
      blendedScore: 0,
      quality: 0,
      valuation: 0,
      management: 0,
      technicals: 0,
      cmp: 0,
      pe: '-',
      pb: '-',
      mcap: '-',
      status: 'Needs Review'
    };
    setSelectedStock(newStock);
    setActiveScreen('stock-deep-dive');
  };

  const handleBackToMarket = () => {
    setSelectedStock(null);
    setActiveScreen('market-analysis');
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'market-analysis':
        return <MarketAnalysis onStockClick={handleStockClick} />;
      case 'new-analysis':
        return <NewAnalysisLaunchpad onStartAnalysis={handleStartAnalysis} />;
      case 'stock-deep-dive':
        return selectedStock ? (
          <StockDeepDive stock={selectedStock} onBack={handleBackToMarket} />
        ) : (
          <MarketAnalysis onStockClick={handleStockClick} />
        );
      case 'diagnostics':
        return <Diagnostics />;
      case 'portfolio':
        return <Portfolio />;
      case 'data-import':
        return <DataImportDesk />;
      default:
        return <MarketAnalysis onStockClick={handleStockClick} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface text-on-surface">
      <Sidebar activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      
      <main className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen + (selectedStock?.ticker || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex-1 flex flex-col min-w-0 h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
