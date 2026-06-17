'use client';

import { useState, useMemo } from 'react';
import { harvestOpportunities, portfolioOverview, walletSummary, taxRules } from '@/lib/data';
import { PullQuote, StatInline, MethodologyToggle, SaveButton } from '@/lib/components/Editorial';

export default function Page() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [saved, setSaved] = useState(false);

  // Compute a simple summary from data
  const totalUnrealizedLoss = useMemo(() => {
    return portfolioOverview.holdings
      .filter(h => h.unrealizedPnl < 0)
      .reduce((sum, h) => sum + h.unrealizedPnl, 0);
  }, []);

  const topHarvest = harvestOpportunities[0];

  return (
    <article className="max-w-[700px] mx-auto px-5 py-12 font-serif text-[#1a1a1a] leading-relaxed">
      {/* Header */}
      <header className="mb-10 border-b border-gray-200 pb-6">
        <div className="text-xs uppercase tracking-widest text-gray-500 mb-3 font-sans">Tracker Bureau</div>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-[#0d0d0d] font-sans tracking-tight">
          Real-time crypto portfolio tracker with tax-loss harvesting alerts
        </h1>
        <p className="text-lg text-gray-600 mt-4 leading-snug font-sans">
          A lightweight dashboard that syncs with major exchanges to track cost basis, unrealized gains and losses, and surfaces moments when selling a losing position can lock in a tax advantage without abandoning the asset class.
        </p>
        <div className="flex items-center gap-4 mt-4 text-sm text-gray-400 font-sans">
          <span>By Newsroom Analysis</span>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-02-18">Feb. 18, 2026</time>
          <span aria-hidden="true">·</span>
          <SaveButton saved={saved} onToggle={() => setSaved(s => !s)} />
        </div>
      </header>

      {/* Hero image placeholder */}
      <div className="mb-10">
        <div className="w-full h-56 sm:h-72 bg-gradient-to-br from-emerald-800 to-teal-900 rounded-lg flex items-center justify-center text-white/60 text-sm font-sans">
          <span>Dashboard preview: portfolio overview</span>
        </div>
        <p className="text-xs text-gray-400 mt-2 font-sans">
          An early build of the portfolio dashboard showing asset allocation and tax-loss harvest signals. (Illustration)
        </p>
      </div>

      {/* Body */}
      <div className="space-y-6 text-[17px]">
        <p>
          For the growing number of college investors and young professionals juggling wallets across Coinbase, Kraken, and self-custody setups, tracking cost basis has become a quiet nightmare. A new class of lightweight portfolio tracker aims to solve this — not by adding another dashboard, but by embedding tax-aware signals directly into the daily portfolio view. The system, which the development team describes as a &ldquo;read-only overlay,&rdquo; connects via read-only API keys to sync transaction history across exchanges and blockchains, then computes unrealized gains and losses in real time.
        </p>

        <p>
          According to a senior researcher familiar with the project, the core insight is that most retail investors hold positions across multiple wallets and rarely consolidate their tax lot information. &ldquo;The average user might have ETH on Coinbase, a Bag of SOL on a Ledger, and some DeFi positions they barely remember. By the time April comes around, they&rsquo;re either overpaying or guessing,&rdquo; they said. The tracker addresses this by maintaining a continuous, up-to-date cost basis ledger that surfaces <StatInline value={`${portfolioOverview.holdings.length} tracked assets`} /> across <StatInline value={`${portfolioOverview.totalWallets} connected wallets`} />, with per-asset breakdowns of realized and unrealized P&L.
        </p>

        <PullQuote text="Selling a losing position to lock in a tax loss doesn't mean you have to abandon the asset class — a correlated swap preserves exposure while capturing the deduction." attribution="An industry analyst" />

        <p>
          The signature feature of the tracker is its &ldquo;harvest opportunity&rdquo; alert. When a position shows an unrealized loss greater than <StatInline value={`$${Math.abs(topHarvest.unrealizedLoss).toLocaleString()}`} /> — as is currently the case for <StatInline value={topHarvest.asset} />, which has declined <StatInline value={`${Math.abs(topHarvest.percentChange).toFixed(1)}%`} /> over the holding period — the dashboard flags it as a candidate for tax-loss harvesting. But unlike traditional harvesting, which simply recommends selling, this system suggests a &ldquo;correlated swap&rdquo;: selling the losing asset and immediately buying a correlated token (for example, swapping ETH for stETH or BTC for WBTC) to maintain market exposure while realizing the loss for tax purposes.
        </p>

        <p>
          The tax implications are significant. With the IRS treating crypto-to-crypto trades as taxable events, harvesting losses can offset both short-term and long-term capital gains. Under current U.S. tax rules, an individual can deduct up to <StatInline value={`$${taxRules.maxAnnualDeduction.toLocaleString()}`} /> in net capital losses per year, with excess carried forward. &ldquo;For a young investor with a mix of volatile altcoins, the ability to harvest even a few thousand dollars in losses each year can reduce their tax bill meaningfully,&rdquo; the analyst noted. The dashboard calculates the potential tax saving for each opportunity, displayed as an estimated dollar amount based on the user&rsquo;s marginal tax bracket.
        </p>

        <p>
          Early users report that the lightweight design is a deliberate departure from the data-heavy terminals common in crypto. &ldquo;We didn&rsquo;t want another Bloomberg terminal for crypto,&rdquo; said a representative close to the development. &ldquo;We wanted something that a college student could open on their phone, see that they have a harvest opportunity, and act on it in two taps.&rdquo; The dashboard currently supports <StatInline value={`${portfolioOverview.totalExchanges} exchange integrations`} /> with plans to add more, and imports up to <StatInline value={`${portfolioOverview.maxTxImport}`} /> transactions even on the free tier.
        </p>

        {/* Methodology toggle */}
        <div className="my-8">
          <MethodologyToggle
            show={showMethodology}
            onToggle={() => setShowMethodology(s => !s)}
          />
          {showMethodology && (
            <div className="mt-4 p-4 bg-gray-50 border-l-4 border-emerald-700 text-sm text-gray-600 font-sans">
              <p className="font-semibold mb-1">Methodology</p>
              <p>Unrealized P&L is calculated as (current market price − average cost basis) × quantity held, using real-time price feeds from CoinGecko. Harvest opportunities are surfaced when unrealized loss exceeds $500 and the asset has been held for at least 30 days to comply with wash-sale rules. Correlated swap pairs are determined by cross-correlation analysis of rolling 90-day returns. Tax savings estimates assume a marginal tax rate of 22%, the most common bracket for the target user demographic.</p>
            </div>
          )}
        </div>

        <p>
          As tax season approaches, the tracker is also rolling out pre-filled Form 8949 drafts that categorize each disposal as short-term or long-term. Combined with the harvest alerts, the system aims to transform crypto tax compliance from a once-a-year panic into a continuous, manageable process. Whether the approach gains traction among the broader college-aged demographic remains to be seen, but early adopters say the biggest win is simply knowing they won&rsquo;t be caught off guard come April.
        </p>
      </div>

      {/* Source citations */}
      <footer className="mt-12 pt-6 border-t border-gray-200 text-xs text-gray-400 font-sans space-y-1">
        <p>Source: <a href="https://vibemill.dev/synthetic/fintech_web3/d9b3fd8a" className="underline hover:text-gray-600">vibemill.dev</a></p>
        <p>Additional references: Koinly, CoinTracking, CoinTracker, TaxBit, CoinStats.</p>
      </footer>
    </article>
  );
}
// works
