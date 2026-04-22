# Stock Deep Dive - Modular Design Specification

This document details the architecture, components, and inter-connectivity of the **Stock Deep Dive** view. Each tab is treated as a specialized research module.

---

## 1. Global Deep Dive Navigation
- **Architecture**: A sticky top navigation bar with 10 condensed tabs.
- **Labels**: Overview, Quality, Valuation, Thesis, Growth, Management, Technicals, Sentiment, Data, Peers.
- **Micro-interactions**: Active tab has an underline; clicking a tab triggers a `Framer Motion` fade/slide transition for the content.

---

## 2. Tab-by-Tab Breakdown

### 2.1. Overview Tab (The Dashboard)
*The entry point for any deep dive.*
- **Action Header**: Contains "Mark as Verified", "Compare with Peers", and "Request Peer Review" (a toggle with visual feedback).
- **Scoring Matrix**: 4 large KPI cards (Quality, Valuation, Technicals, Management) with numeric scores and secondary trends.
    - **Linking**: Clicking any card navigates the user to that specific tab.
- **Valuation Compass**: A visual gauge showing where the CMP (Current Market Price) sits relative to the Bull/Base/Bear Intrinsic Values.
- **Quick SWOT**: Bulleted lists for Bull Case (Green) and Red Flags (Red).

### 2.2. Quality Tab (Moat & Efficiency)
*Analyzes the business's structural advantage.*
- **Moat Strength Block**: Horizontal progress bars for Switching Costs, Brand Power, and Network Effect.
- **Efficiency Grid**: 4 cards showing ROCE, ROE, ROIC, and Asset Turnover.
- **Profitability Trend**: A 5-year bar chart (Operating Margin vs. Net Margin).
- **Competitive Positioning Matrix**: A 2D scatter plot (Innovation vs. Market Share).

### 2.3. Valuation Tab (Intrinsic Alpha)
*The core of the research desk.*
- **Dual Method Modeler**:
    1. **Method A: Perpetual Growth (DCF)**: Uses terminal growth rate (g).
    2. **Method B: Exit Multiple**: (NEW) Calculates terminal value based on a projected EV/EBITDA or P/E multiple at the end of Year 5.
- **Sensitivity Matrix**: A 5x3 or 5x5 grid showing Fair Value changes relative to WACC and Terminal assumptions.
- **SOTP (Sum of the Parts)**: A stacked bar chart breaking down enterprise value by business segments.
- **Peer Multiples Grid**: Columnar comparison of P/E, EV/EBITDA, and P/S relative to the base stock.
- **Linking**: A "Drill Down" button next to Revenue Growth navigates the user directly to the **Growth Drivers** tab.

### 2.4. Growth Drivers Tab (CAGR Decomposition)
*Explains exactly where the Revenue Growth in the DCF comes from.*
- **Growth SOTP Header**: A large aggregate CAGR (e.g., 14.5%) decomposed into a stacked bar chart of segments.
- **Driver Detail Cards**: Detailed analysis of each segment including TAM (Total Addressable Market), Market Share, and Segment Growth.
- **Catalyst Roadmap**: A vertical timeline of upcoming product launches or market events that validate growth assumptions.

### 2.5. Thesis Tab (Bull vs. Bear)
*The narrative conviction.*
- **Catalyst Timeline**: Horizontal pulse chart showing upcoming quarterly events color-coded by expected impact.
- **Bull/Bear Split**: Two-column layout contrasting core investment arguments against key risks.

### 2.6. Management Tab (Governance & Trust)
*Analyzes capital allocation and alignment.*
- **Leadership Profile**: CEO photo, tenure, and "Alignment Score" (based on share ownership).
- **Capital Allocation History**: Narrative cards showing major acquisitions/divestments over 5-10 years.
- **Shareholder Returns Gauge**: Multi-color bar showing the split between Dividends, Buybacks, and Reinvestment.
- **Shareholding Pattern (India Specific)**: Gauge or pie chart showing Promoter, FII, DII, and Public holdings.

### 2.7. Technicals Tab (Momentum & Sentiment)
*The price action signal.*
- **Trend Gauge**: Large needle gauge showing "Strong Bearish" to "Strong Bullish".
- **Indicator Matrix**: RSI, MACD, Moving Averages (50/200 DMA) with "Overbought/Oversold" signals.
- **Support/Resistance Levels**: Horizontal levels displayed on a price chart.

### 2.8. Sentiment Tab (Crowd & News)
*Real-time pulse of the market.*
- **Sentiment Gauge**: Aggregated score from news, social media, and analyst reports.
- **Correlation Chart**: Price vs. Sentiment overlay to identify "Hype Cycles".

### 2.9. Peers Tab (Sector Matrix)
*Benchmarking against the competition.*
- **The Matrix Header**: Fixed columns for Metric Labels, Fixed first column for Base Stock.
- **Relative Delta System**: Every value is compared to the Base Stock. If a peer has a lower P/E, the cell is highlighted green.
- **Sector Heatmap": Visual representation of sector performance.

### 2.10. Data Tab (Import & Integrity)
*Raw data audit trail.*
- **Trust Audit**: Log of when metrics were last updated and by which analyst.
- **Export Control**: Buttons to download raw financial models (Excel) or research reports (PDF).

---

## 3. Component Linking Logic

| Action | Source Component | Target Subview | Context Passed |
| :--- | :--- | :--- | :--- |
| Click "Quality Score" | Overview Card | `quality-details` | active subview state |
| Click "Valuation Score"| Overview Card | `valuation-details`| active subview state |
| Click "Compare" | Overview Header | `comparison` | peer universe |
| Click "Drill Down" | Valuation Sliders | `growth-drivers`| growth assumptions |
| Click "Adjust Inputs" | Valuation Summary | `valuation-details`| toggle `isAdjusting` |

---

## 4. Valuation Component - Implementation Details (Indian NSE Context)

### 4.1. Exit Multiple Method Components
- **Inputs**: Exit Multiple (Target P/E or Target EV/EBITDA), Discount Rate (WACC).
- **Logic**: 
    - `Terminal Value = (Year 5 Projected Earnings) * (Exit Multiple)`
    - `Fair Value = PV(Future Cash Flows) + PV(Terminal Value)`
- **Display**: A toggle switch between "Perpetual Growth" and "Exit Multiple" within the Valuation tab to live-update the Fair Value estimate.

### 4.2. Localized Ratios
- **Market Cap**: Displayed in ₹ Crores.
- **PE vs Sector PE**: Visual comparison bar showing relative valuation within the Indian context.
