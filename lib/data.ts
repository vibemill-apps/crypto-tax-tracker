// Hardcoded data for the crypto portfolio tracker editorial article

export const portfolioOverview = {
  totalValue: 42850,
  totalWallets: 7,
  totalExchanges: 2,
  maxTxImport: 10000,
  holdings: [
    { asset: 'BTC', quantity: 0.42, avgCostBasis: 42600, currentPrice: 49870, unrealizedPnl: 3053.4 },
    { asset: 'ETH', quantity: 3.2, avgCostBasis: 2850, currentPrice: 2640, unrealizedPnl: -672 },
    { asset: 'SOL', quantity: 45, avgCostBasis: 142, currentPrice: 128, unrealizedPnl: -630 },
    { asset: 'ADA', quantity: 1200, avgCostBasis: 0.38, currentPrice: 0.45, unrealizedPnl: 84 },
    { asset: 'AVAX', quantity: 28, avgCostBasis: 35.2, currentPrice: 31.8, unrealizedPnl: -95.2 },
    { asset: 'DOT', quantity: 55, avgCostBasis: 7.1, currentPrice: 6.4, unrealizedPnl: -38.5 },
  ],
};

export const harvestOpportunities = [
  {
    asset: 'ETH',
    unrealizedLoss: -672,
    percentChange: -7.4,
    holdingPeriodDays: 145,
    potentialTaxSaving: 148,
    swapSuggestion: 'ETH → stETH',
  },
  {
    asset: 'SOL',
    unrealizedLoss: -630,
    percentChange: -9.9,
    holdingPeriodDays: 92,
    potentialTaxSaving: 139,
    swapSuggestion: 'SOL → mSOL',
  },
  {
    asset: 'AVAX',
    unrealizedLoss: -95.2,
    percentChange: -9.7,
    holdingPeriodDays: 60,
    potentialTaxSaving: 21,
    swapSuggestion: 'AVAX → sAVAX',
  },
];

export const walletSummary = [
  { name: 'Coinbase', type: 'Exchange', balance: 18200, lastSync: '2026-02-18T14:30:00Z' },
  { name: 'Kraken', type: 'Exchange', balance: 9400, lastSync: '2026-02-18T14:28:00Z' },
  { name: 'Ledger Nano X', type: 'Hardware', balance: 12000, lastSync: '2026-02-17T09:00:00Z' },
  { name: 'MetaMask (Ethereum)', type: 'Self-Custody', balance: 2300, lastSync: '2026-02-18T14:25:00Z' },
  { name: 'Phantom (Solana)', type: 'Self-Custody', balance: 450, lastSync: '2026-02-18T14:20:00Z' },
  { name: 'Kucoin', type: 'Exchange', balance: 300, lastSync: '2026-02-17T11:00:00Z' },
  { name: 'Uniswap LP', type: 'DeFi', balance: 200, lastSync: '2026-02-18T13:00:00Z' },
];

export const taxRules = {
  maxAnnualDeduction: 3000,
  washSaleRule: 'Not yet applied to crypto by IRS, but voluntary compliance recommended',
  holdingPeriodThresholdDays: 365,
  shortTermRate: 'Ordinary income rate',
  longTermRate: '0%, 15%, or 20% depending on income',
};
// adjust
// not sure why
// nudge
// tweak
