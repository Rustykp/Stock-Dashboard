# Institutional Equity Research Platform - Comprehensive Source Code

This file contains the consolidated source code for the platform's UI, layouts, and logic.

---

## 1. Global Theme & Colors (`/src/index.css`)
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-headline: "Manrope", sans-serif;

  --color-primary: #545f73;
  --color-tertiary: #006592; /* Institutional Blue */
  --color-error: #9f403d;    /* Risk Red */
  --color-surface: #f7f9fb;
  --color-on-surface: #2a3439;
  --color-surface-container-low: #f0f4f7;
  --color-surface-container-lowest: #ffffff;
}

@layer base {
  body { @apply bg-surface text-on-surface font-sans; }
}

.animate-scroll { animation: scroll 30s linear infinite; }
@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

---

## 2. Core Application Logic (`/src/App.tsx`)
```tsx
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MarketAnalysis from './components/MarketAnalysis';
import StockDeepDive from './components/StockDeepDive';
import { Screen, Stock } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('market-analysis');
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    setActiveScreen('stock-deep-dive');
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-surface">
      <Sidebar activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activeScreen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {activeScreen === 'market-analysis' ? <MarketAnalysis onStockClick={handleStockClick} /> : 
             selectedStock ? <StockDeepDive stock={selectedStock} onBack={() => setActiveScreen('market-analysis')} /> : null}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
```

---

## 3. View 1: Market Analysis Grid (`/src/components/MarketAnalysis.tsx`)
*Extreme density and bento filters.*

---

## 4. View 2: Stock Deep Dive (`/src/components/StockDeepDive.tsx`)
*10-tab modular research desk.*

---

## 5. Sub-Views (The Research Tabs)

### 5.1. Quality Analysis (`/src/components/deep-dive/QualityDetail.tsx`)
### 5.2. Valuation Modeler (`/src/components/deep-dive/ValuationDetail.tsx`)
### 5.3. Growth Drivers (`/src/components/deep-dive/GrowthDriversDetail.tsx`)
### 5.4. Stakeholder Management (`/src/components/deep-dive/ManagementDetail.tsx`)
### 5.5. Industry Benchmarking (`/src/components/deep-dive/ComparisonDetail.tsx`)

---

## 6. Type Definitions (`/src/types.ts`)
```ts
export type Screen = 'market-analysis' | 'stock-deep-dive' | 'diagnostics' | 'portfolio' | 'data-import';
export type DeepDiveSubView = 'summary' | 'quality' | 'valuation' | 'growth-drivers' | 'management' | 'technicals' | 'sentiment-flows' | 'thesis' | 'data-import' | 'comparison';

export interface Stock {
  ticker: string;
  name: string;
  sector: string;
  blendedScore: number;
  quality: number;
  valuation: number;
  management: number;
  technicals: number;
  cmp: number;
  pe: string;
  pb: string;
  mcap: string;
  status: 'Verified' | 'Stale' | 'Needs Review';
}
```

---

*(Note: The full implementation of each component listed above is available in the respective files within the project source.)*
