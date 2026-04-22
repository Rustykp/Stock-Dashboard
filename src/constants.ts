import { Stock } from './types';

export const MOCK_STOCKS: Stock[] = [
  {
    ticker: 'MSFT',
    name: 'Microsoft Corp',
    sector: 'Technology',
    blendedScore: 92,
    quality: 9.4,
    valuation: 4.2,
    management: 8.8,
    technicals: 6.1,
    cmp: 420.72,
    pe: '38.2x',
    pb: '12.4x',
    mcap: '3.12T',
    status: 'Verified'
  },
  {
    ticker: 'GOOGL',
    name: 'Alphabet Inc',
    sector: 'Communication',
    blendedScore: 84,
    quality: 8.1,
    valuation: 3.5,
    management: 8.9,
    technicals: 7.6,
    cmp: 152.26,
    pe: '25.8x',
    pb: '6.1x',
    mcap: '1.89T',
    status: 'Stale'
  },
  {
    ticker: 'TSLA',
    name: 'Tesla Inc',
    sector: 'Consumer Disc.',
    blendedScore: 46,
    quality: 5.2,
    valuation: 2.1,
    management: 6.4,
    technicals: 4.8,
    cmp: 175.79,
    pe: '64.5x',
    pb: '8.9x',
    mcap: '559B',
    status: 'Needs Review'
  },
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corp',
    sector: 'Semiconductors',
    blendedScore: 98,
    quality: 9.8,
    valuation: 4.2,
    management: 9.8,
    technicals: 6.1,
    cmp: 903.56,
    pe: '78.1x',
    pb: '52.3x',
    mcap: '2.26T',
    status: 'Verified'
  },
  {
    ticker: 'JPM',
    name: 'JPMorgan Chase',
    sector: 'Financials',
    blendedScore: 76,
    quality: 7.8,
    valuation: 6.2,
    management: 8.8,
    technicals: 7.2,
    cmp: 196.31,
    pe: '12.1x',
    pb: '1.9x',
    mcap: '565B',
    status: 'Verified'
  }
];
