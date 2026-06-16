'use client';

import { ReactNode } from 'react';

// Pull Quote component with vertical rule
export function PullQuote({
  text,
  attribution,
}: {
  text: string;
  attribution: string;
}) {
  return (
    <aside className="my-8 pl-6 border-l-4 border-emerald-700 py-4 pr-2">
      <blockquote className="text-2xl leading-snug font-serif italic text-[#1a1a1a]">
        &ldquo;{text}&rdquo;
      </blockquote>
      <cite className="block mt-3 text-sm font-sans not-italic text-gray-500">
        — {attribution}
      </cite>
    </aside>
  );
}

// Inline stat panel — a small tinted inline element for data figures
export function StatInline({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 mx-1 bg-emerald-50 text-emerald-900 rounded text-sm font-semibold font-sans border border-emerald-200">
      {value}
    </span>
  );
}

// Methodology toggle button
export function MethodologyToggle({
  show,
  onToggle,
}: {
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="inline-flex items-center gap-2 text-sm font-sans text-emerald-700 hover:text-emerald-800 transition-colors border border-emerald-300 px-4 py-2 rounded-full hover:bg-emerald-50"
      aria-expanded={show}
    >
      <span className="text-base leading-none">{show ? '−' : '+'}</span>
      {show ? 'Hide methodology' : 'Show methodology'}
    </button>
  );
}

// Save for later button with local state
export function SaveButton({
  saved,
  onToggle,
}: {
  saved: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 text-xs font-sans transition-colors ${
        saved ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
      }`}
      aria-label={saved ? 'Remove from saved articles' : 'Save article for later'}
    >
      <svg
        className="w-4 h-4"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}
