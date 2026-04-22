# Institutional Equity Research Platform (India) - Deep Dive Design Specification

## 1. System Architecture & State Management

### 1.1. Core Framework
- **Runtime**: React 18+ with TypeScript for strict type safety across financial data models.
- **Styling**: Tailwind CSS 4.0 (Utility-first) with a custom Material 3-inspired theme.
- **Icons**: Lucide-React (Stroke-based, consistent 2px weight).
- **Animations**: Framer Motion for layout transitions and micro-interactions.
- **Target Platform**: **Desktop Only** (Optimized for 1920x1080 and 1440p displays).

### 1.2. State Management Strategy
- **Global Navigation**: Managed via `activeView` state ('market' | 'deep-dive').
- **Deep-Dive Subviews**: Managed via `activeSubView` state within the `StockDeepDive` component, with a custom event listener (`navigate-subview`) for cross-component navigation.
- **Persistence**: `localStorage` is used for the `market_watchlist` (array of tickers) to ensure user-curated universes persist across sessions.
- **Filtering Logic**: A unified `filteredStocks` derived state in `MarketAnalysis.tsx` that combines:
    - `searchQuery` (string match on Ticker, Name, Sector).
    - `activeFilter` (enum: 'best', 'value', 'watchlist', 'verified', 'tier1', 'tier2', 'tier3', 'all').

---

## 2. Visual Language & Design Tokens

### 2.1. Surface System (The "Bento" Logic)
Hierarchy is established through color-coded surfaces rather than traditional shadows:
- **Level 0 (Background)**: `#F7F9FB` (Cool grey-blue tint).
- **Level 1 (Section Containers)**: `#F0F4F7` (Subtle contrast for grouping).
- **Level 2 (Active Cards)**: `#FFFFFF` (Pure white for primary data focus).
- **Level 3 (Interactive/Hover)**: `#E1E9EE` (Clear feedback on interaction).

### 2.2. Semantic Color Mapping
- **Tertiary (`#006592`)**: Represents "Institutional Quality" and "Verified Data". Used for high scores, verified badges, and primary growth indicators.
- **Error (`#9F403D`)**: Represents "Risk" and "Value Traps". Used for low scores, red flags, and negative price action.
- **Primary (`#545F73`)**: Structural color for headers, sidebars, and primary navigation backgrounds.

### 2.3. Localization (India)
- **Currency**: All financial values must be prefixed with the **₹ (INR)** symbol.
- **Number Formatting**: Use the Indian Numbering System (Lakhs/Crores) for large values (e.g., ₹1.2 Cr instead of 12M).
- **Exchange Labels**: Tickers should explicitly state the exchange (e.g., `NSE: RELIANCE` or `BSE: HDFCBANK`).

---

## 3. View 1: Market Analysis (The Screening Desk)

### 3.1. Ticker Tape (NSE/BSE Pulse)
- **Implementation**: Infinite CSS animation (`scroll`) with a 30s duration.
- **Data Points**: NIFTY 50, SENSEX, NIFTY BANK, NIFTY IT, and high-volume tickers (RELIANCE, HDFCBANK, TCS).
- **Visual**: High-contrast `on-surface` text for tickers to ensure legibility against the `surface-dim` background.

### 3.2. The Screening Grid (Table)
- **Ticker Cell**: 
    - Interactive `Star` icon for watchlist management.
    - Status Bar: Vertical 4px bar color-coded by `status` (Verified=Blue, Stale=Grey, Needs Review=Red).
- **Blended Score**: 
    - Horizontal progress bar with dynamic color mapping:
        - `score > 80`: Tertiary (Blue)
        - `score > 60`: Secondary (Slate)
        - `score <= 60`: Error (Red)
- **Quality/Val/Mgmt Triad**: 
    - Displays three core scores in a compact `10px` bold uppercase format.
    - Includes a mini SVG sparkline representing the trend of these scores over the last 5 updates.

### 3.3. Interactive Bento Footer
- **Market Breadth**: Calculates `(verifiedCount / totalCount) * 100`. Clicking toggles a global filter for verified assets only.
- **Quality Conviction**: 
    - Tier 1: Quality ≥ 9 (Core Focus)
    - Tier 2: Quality 7-9 (Growth Proxy)
    - Tier 3: Quality < 7 (Value Trap)
    - Each tier acts as a radio filter for the grid.

---

## 4. View 2: Stock Deep Dive (The Research Lab)

### 4.1. Navigation & Tab Architecture
- **Tab Set**: 10 specialized views for comprehensive analysis.
- **Condensed Nav**: High-density top bar optimized for desktop workflows.
- **Detailed Component Spec**: For a full breakdown of every tab (Overview, Quality, Valuation, etc.), refer to the [DEEP_DIVE_SPEC.md](./DEEP_DIVE_SPEC.md).

### 4.2. Functional Linking & Intelligence
Sections are not isolated; they are interconnected via "Analytical Drill-Downs":
- **Score -> Detail**: Clicking any Score Card in the Overview jumps to the respective detail tab.
- **Valuation -> Growth**: The "Revenue Growth" slider in the Valuation modeler includes a **Drill Down** button that navigates directly to the **Growth Drivers** tab to justify the assumptions.
- **Metrics -> Comparison**: Contextual "Compare" buttons launch the Peer Matrix with the selected sector pre-loaded.

### 4.3. Valuation Methodologies (Indian Context)
- **DCF (Intrinsic)**: Default perpetual growth model.
- **Exit Multiple Method**: Optional toggle to calculate terminal value based on Year 5 Target Multiples (P/E or EV/EBITDA).
- **SOTP (Sum of the Parts)**: Visual breakdown for conglomerate/holding companies.

---

## 5. Micro-interactions & Animations

### 5.1. Transitions
- **View Switching**: `AnimatePresence` with a fade-in and subtle slide-up (`y: 20 -> 0`) to give a sense of depth.
- **Grid Filtering**: Layout animations for rows to smoothly reorder or disappear when filters are applied.

### 5.2. Feedback Loops
- **Watchlist Toggle**: Star icon scales up (`scale: 1.2`) and fills with color on click.
- **Peer Review Request**: Button transforms from "Request" to "Requested" with a checkmark icon and a background color shift to `tertiary/20`.

---

## 6. Data Integration & Scraping Strategy (India)

### 6.1. Real-time Connection (Firebase/Firestore)
- **Collections**: `stocks`, `users`, `watchlists`, `analysis_notes`.
- **Real-time Sync**: Use `onSnapshot` for the main stock universe to reflect live price changes and analyst updates.

### 6.2. External Data Proxies (Free & Reliable for India)
To build the actual dashboard with free and scrapable data, the following proxies are suggested:

1.  **Yahoo Finance (via `yfinance` or `yahoo-finance2`)**:
    *   **Reliability**: High for Indian stocks (NSE/BSE).
    *   **Usage**: Use tickers with `.NS` (NSE) or `.BO` (BSE) suffixes (e.g., `RELIANCE.NS`).
    *   **Data**: Provides OHLC, Volume, Market Cap, PE, and basic financials.
2.  **Google Finance (via `googlefinance` or direct scraping)**:
    *   **Reliability**: Very high for real-time (delayed) price data.
    *   **Usage**: Scrape the "Price" and "Change" fields from `google.com/finance/quote/RELIANCE:NSE`.
3.  **NSE India Website (via `nsetools` or `nsepython`)**:
    *   **Reliability**: Official source.
    *   **Scraping Strategy**: Use headers to mimic a browser (User-Agent) to avoid blocks. Provides the most accurate delivery data and corporate actions.
4.  **Screener.in (Scraping)**:
    *   **Reliability**: High for fundamental data (Balance Sheets, Cash Flows).
    *   **Usage**: Scrape the "Ratios" and "Quarters" tables for deep fundamental analysis.

---

## 7. Missing Analytical Details (Indian Specifics)
- **Corporate Actions Block**: A dedicated section in the Overview or Data tab showing upcoming Dividends, Bonus issues, and Stock Splits.
- **Pledged Promoter Holding**: A critical metric for Indian stocks; should be highlighted in the Management or Quality tab if pledging is > 10%.
- **Industry PE Comparison**: In the Valuation tab, compare the stock's PE with the **Industry PE** to identify relative undervaluation.

---

## 8. Bridging Simplicity & Institutional Grade (UX Strategy)

To ensure the platform is accessible to domestic users while maintaining institutional depth, the following UX strategies must be implemented:

### 8.1. Contextual Intelligence (The "Analyst's Whisper")
- **Plain-English Tooltips**: Every institutional metric (e.g., ROCE, WACC, F-Score) must have a hover-over tooltip that explains:
    - *What it is*: (e.g., "How efficiently the company uses its capital").
    - *Why it matters*: (e.g., "Higher is better; it shows strong competitive advantage").
- **Narrative Summaries**: Replace or augment complex charts with a "Quick Verdict" block (e.g., "Strong fundamentals but valuation is stretched compared to 5-year average").

### 8.2. "Smart Money" Visuals (FII/DII Pulse)
- **Domestic Focus**: Indian users prioritize FII (Foreign) and DII (Domestic) flows. 
- **Visual**: A "Smart Money Pulse" gauge in the Overview tab that shows if institutional holding is increasing or decreasing, simplifying complex shareholding data into a single "Sentiment" indicator.

### 8.3. The "Fair Value" Slider (Simplified DCF)
- **Institutional Logic**: The backend uses a full 10-year DCF.
- **Simple UI**: The user is presented with a single "Optimism Slider" (Conservative to Aggressive). Moving the slider adjusts multiple underlying variables (Growth, Terminal Value) simultaneously, showing the impact on Fair Value without requiring the user to understand WACC math.

### 8.4. One-Click Peer Benchmarking
- **Automatic Peers**: Instead of manual selection, the "Peers" tab should automatically populate with the top 4 competitors by Market Cap within the same NSE/BSE sub-sector.
- **Relative Strength**: Use a simple "Rank in Sector" display (e.g., "Ranked 2nd of 14 in IT Services by Quality").

### 8.5. Event & Results Calendar
- **Domestic Relevance**: A simplified "Upcoming Events" timeline on the Market Analysis view showing:
    - **Earnings Dates**: (e.g., "Reliance Q3 Results in 4 days").
    - **Dividend X-Dates**: Highlighted in green for "Income" seekers.
    - **Board Meetings**: For critical corporate actions.

### 8.6. "Traffic Light" Scanning
- **Visual**: Use the Red/Amber/Green system consistently across the grid. A user should be able to scan the "Blended Score" column and immediately know the "Health" of the universe without reading a single number.
