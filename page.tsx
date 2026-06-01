import React from "react";

const plans = [
  {
    id: 1,
    name: "Starter Slot",
    investment: "₹910",
    payout: "₹9,000",
    subtitle: "Beginners looking to test the micro-pooling model with minimal risk.",
    badge: "Best for Beginners",
    accent: "from-sky-500 to-blue-600",
  },
  {
    id: 2,
    name: "Growth Slot",
    investment: "₹15,000",
    payout: "₹40,000",
    subtitle: "Investors looking for steady, accelerated capital growth.",
    badge: "Steady Growth",
    accent: "from-violet-500 to-fuchsia-600",
    popular: true,
  },
  {
    id: 3,
    name: "Premium Premium Slot",
    investment: "₹20,000",
    payout: "₹2,000,000",
    subtitle: "High-yield strategic partners maximizing the insider-valuation window.",
    badge: "Maximize Yield",
    accent: "from-amber-500 to-orange-600",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_30%),radial-gradient(circle_at_70%_20%,_rgba(168,85,247,0.18),_transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(251,191,36,0.14),_transparent_28%)]"></div>

      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-semibold tracking-tight text-white">Insider Land Pool</div>
          <a
            href="https://t.me/YourTelegramChannel"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]"
          >
            Join Our Telegram Channel
          </a>
        </div>
      </header>

      <main>
        <section className="relative px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-500/20">
                  Exclusive Real Estate Micro-Investment Project
                </div>
                <div className="space-y-6">
                  <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Pool your capital with an insider-backed property venture.
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                    We acquire high-potential land assets before public market surges, delivering exceptional returns within 6 months.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href="https://t.me/YourTelegramChannel"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:scale-[1.02]"
                  >
                    Join Our Telegram Channel
                  </a>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">
                    Limited slots available
                  </p>
                  <h2 className="text-2xl font-bold text-white">Why this works</h2>
                  <p className="text-slate-300">
                    Insider-backed land assets, tight market timing, and fast blockchain settlement combine to create high-conviction real estate opportunities for micro-investors.
                  </p>
                </div>
                <div className="mt-8 grid gap-4 text-slate-100 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Speed</p>
                    <p className="mt-2 text-lg font-semibold">6-Month Exit</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Privacy</p>
                    <p className="mt-2 text-lg font-semibold">Blockchain Settlement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-800/70 bg-slate-950/90 px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">How It Works</p>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">How Our Micro-Pooling Works</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-slate-950/10">
                <div className="text-3xl font-bold text-cyan-400">1</div>
                <h3 className="mt-4 text-xl font-semibold text-white">Secure Placement</h3>
                <p className="mt-3 text-slate-300">
                  Choose a micro-investment slot that fits your budget.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-slate-950/10">
                <div className="text-3xl font-bold text-cyan-400">2</div>
                <h3 className="mt-4 text-xl font-semibold text-white">Asset Acquisition</h3>
                <p className="mt-3 text-slate-300">
                  Capital is pooled to acquire verified, high-growth insider property plots.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl shadow-slate-950/10">
                <div className="text-3xl font-bold text-cyan-400">3</div>
                <h3 className="mt-4 text-xl font-semibold text-white">6-Month Exit</h3>
                <p className="mt-3 text-slate-300">
                  Assets are liquidated after the scheduled market surge, and returns are distributed directly via secure blockchain channels.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="plans" className="px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Investment Tiers</p>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Choose Your Slot</h2>
              <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
                Select the micro-pooling tier that matches your ambition and growth appetite.
              </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-[2rem] border p-8 shadow-xl shadow-slate-950/10 ${
                    plan.popular ? "border-cyan-400/30 bg-slate-900/90" : "border-white/10 bg-slate-950/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{plan.name}</p>
                    {plan.popular ? (
                      <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-6 space-y-4">
                    <div>
                      <p className="text-sm text-slate-400">Investment</p>
                      <p className="mt-2 text-3xl font-semibold text-white">{plan.investment}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Projected 6-Month Payout</p>
                      <p className="mt-2 text-3xl font-semibold text-emerald-400">{plan.payout}</p>
                    </div>
                    <p className="text-slate-300">{plan.subtitle}</p>
                  </div>

                  <a
                    href="https://t.me/YourTelegramChannel"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    Secure This Slot via Telegram
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-800/60 bg-slate-950/95 px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Secure Blockchain Operations & 24/7 Support</p>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Secure Blockchain Operations & 24/7 Support</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                To ensure fast processing, zero overhead fees, and absolute privacy, all transactions and payouts are coordinated exclusively through secure Blockchain networks managed via Telegram.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Need Help?</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Have questions?</h3>
              <p className="mt-4 text-slate-300 leading-7">
                Have questions about the land registry, verification, or how to get started? Connect with our dedicated support team instantly on WhatsApp.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:shadow-lg hover:shadow-emerald-500/25"
              >
                Contact Support on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
