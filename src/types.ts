export type Screen = 'market-analysis' | 'stock-deep-dive' | 'diagnostics' | 'portfolio' | 'data-import' | 'new-analysis';

export type DeepDiveSubView = 'summary' | 'quality' | 'valuation' | 'valuation-adjust' | 'growth-drivers' | 'management' | 'technicals' | 'sentiment-flows' | 'thesis' | 'data-import' | 'comparison';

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
