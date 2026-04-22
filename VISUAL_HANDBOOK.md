# Visual & Technical Handbook: Institutional Research Platform

This document is a visual and structural blueprint for reproducing or modifying the dashboard UI.

## 1. Color System (Material 3 Adaptive Theme)
Use these exact hex codes to maintain the institutional aesthetic:

| Token | Hex Code | Usage |
| :--- | :--- | :--- |
| **Surface (Base)** | `#F7F9FB` | Primary background for the entire application. |
| **Surface Low** | `#F0F4F7` | Section containers and secondary background tiles. |
| **Surface White** | `#FFFFFF` | Highest-level cards, data inputs, and primary focus areas. |
| **Tertiary (Institutional)** | `#006592` | Success indicators, verified badges, and "Good" scores. |
| **Error (Risk)** | `#9F403D` | Red flags, negative price changes, and "Risk" scores. |
| **Primary (Structure)** | `#545F73` | Headers, sub-navigation tabs, and sidebars. |
| **Text (On-Surface)** | `#2A3439` | Primary high-contrast labels and numeric data. |
| **Text (Variant)** | `#566166` | Secondary captions, units, and tertiary labels. |

---

## 2. Typography Strategy (High-Density Design)
- **Primary Interface Font**: `Inter` (Sans-serif)
- **Data/Header Font**: `Manrope` (Sans-serif) - used for high-impact numeric figures.
- **Micro-Typography**: The UI uses `text-[10px]` or `text-[11px]` for data labels and sub-navigation with `font-bold` and `uppercase` tracking for an "Institutional Bloom" (e.g., Bloomberg/Reuters terminal aesthetic).

---

## 3. Layout Mapping (The Bento Architecture)

### 3.1. Market Analysis (Screener)
- **Header Top**: Search bar (Left), Ticker Tape Marquee (Center), Profile (Right).
- **Control Bar**: Flex row of filter chips ("Best of Best", "Deep Value", "Watchlist").
- **Main Grid**: 11-column data table with extreme horizontal density. 
    - *Highlight*: Rows have a 4px vertical "Trust Color Bar" on the left of the ticker.
- **Footer Cards**: Three distinct "Bento Boxes" (Market Breadth, Quality Conviction, Portfolio Delta).
    - Market Breadth contains a bar chart.
    - Quality Conviction contains a vertical row of 3 selectable tiers.

### 3.2. Stock Deep Dive (The Research Lab)
- **Navigation Bar**: A condensed horizontal nav with 10 tabs (Overview through Peers).
    - Styling: `h-14`, border-bottom on active, `gap-1` spacing.
- **Overview Card**: A 3-column split.
    - Col 1: Vertical Score Cards.
    - Col 2: Valuation Model Summary & SWOT panels.
    - Col 3: Key Ratios & Analyst Consensus list.

---

## 4. Analytical Components & Logic

### 4.1. Valuation Modeler
- **Sliders**: Horizontal sliders for WACC, Revenue Growth, and Operating Margin.
- **Linking**: The "Revenue Growth" slider has a "Drill Down" link that navigates to the **Growth Drivers** tab.
- **Exit Multiple Method**: A toggle choice between Perpetual Growth (g) and Exit Multiple (EV/EBITDA).

### 4.2. Shareholding Pattern (Indian NSE Focus)
- **Component**: A multi-color radial or gauge chart showing:
    - **Promoters** (Blue)
    - **FII (Foreign)** (Light Blue)
    - **DII (Domestic)** (Grey)
    - **Public** (Light Grey)

### 4.3. Peer Matrix
- **Layout**: Columnar display where the target stock stays fixed in Col 1 as a benchmark for comparison against NSE/BSE peers.

---

## 5. Global CSS Reference
Refer to `/src/index.css` for the complete `@theme` configuration and the custom scroll animations used for the ticker tape.
