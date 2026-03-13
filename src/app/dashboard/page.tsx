"use client";

import Image from "next/image";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100">
      <div className="layout-container flex h-full grow flex-col">
        {/* Top Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-brand-primary/10 px-6 py-3 bg-white dark:bg-bg-dark">
          <div className="flex items-center gap-4 text-brand-primary dark:text-slate-100">
            <Link href="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-brand-primary text-3xl">gavel</span>
              <h2 className="text-xl font-bold leading-tight tracking-tight text-brand-primary dark:text-white">AI-Lawyer</h2>
            </Link>
          </div>
          <div className="flex flex-1 justify-end gap-6 items-center">
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center rounded-lg bg-brand-primary/5 dark:bg-slate-800 px-3 py-1.5 border border-brand-primary/10">
                <span className="material-symbols-outlined text-brand-accent text-xl mr-2">search</span>
                <input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-brand-accent/60" placeholder="Search analysis history..." type="text" />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center justify-center rounded-lg size-10 bg-brand-primary/5 hover:bg-brand-primary/10 dark:bg-slate-800 text-brand-primary dark:text-slate-100">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="flex items-center justify-center rounded-lg size-10 bg-brand-primary/5 hover:bg-brand-primary/10 dark:bg-slate-800 text-brand-primary dark:text-slate-100">
                <span className="material-symbols-outlined">settings</span>
              </button>
            </div>
            <div className="bg-brand-primary/20 rounded-full size-10 border-2 border-brand-primary/10 flex items-center justify-center overflow-hidden">
              <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUXl0v2pZULFe0FtxEat-U45_dA53VQz9Tjo-xryt2uGhHy9Gc4Fg34ygmQ0v_kdOgeZVqE2R4VYHeQvRUWycmuVgyyQkyJfggfE9v1vn7b_RNEXyW_O4aAWb-oh8hAJ6c66-8MKoehwq8lvmNqJk7Eyl1tviHrKjUZaFbsKlQtKPwNgSsgv-IczqWXlwxYxi2b0zk4OWmDdzln1VezrqqNTgGpuAr0Ie0y38HVRRy2NxQGBPv7E8UAI2xWj466hTUKkEDj-yEjH94" />
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 lg:px-10 py-8 max-w-7xl mx-auto w-full">
          {/* Summary Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Risk Gauge */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-brand-primary/10 shadow-sm flex flex-col items-center justify-center">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-4">Overall Risk Score</h3>
              <div className="relative size-40">
                <svg className="size-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle className="text-brand-primary/10" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-warning" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.32" strokeDashoffset="62.83" strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
                  <span className="text-4xl font-black text-warning">75</span>
                  <span className="text-xs text-brand-accent">High Risk</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-center text-slate-500">Benchmark: Avg SaaS Agreement 42/100</p>
            </div>
            {/* Contract Summary */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-brand-primary/10 shadow-sm col-span-1 lg:col-span-2">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-primary dark:text-slate-100">Master Services Agreement</h3>
                  <p className="text-sm text-brand-accent">ID: #8821-ANONYMIZED • Updated 2 hours ago</p>
                </div>
                <span className="bg-warning/10 text-warning px-3 py-1 rounded-full text-xs font-bold">Needs Review</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/5">
                  <p className="text-xs text-brand-accent">Parties</p>
                  <p className="font-semibold text-sm">2 Anonymized</p>
                </div>
                <div className="p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/5">
                  <p className="text-xs text-brand-accent">Liability Cap</p>
                  <p className="font-semibold text-sm text-warning">Unlimited</p>
                </div>
                <div className="p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/5">
                  <p className="text-xs text-brand-accent">Jurisdiction</p>
                  <p className="font-semibold text-sm">Delaware, US</p>
                </div>
                <div className="p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/5">
                  <p className="text-xs text-brand-accent">Term</p>
                  <p className="font-semibold text-sm">Auto-renew</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Analysis Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-8">
            {/* Left: Contract Text */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand-primary/10 shadow-sm flex flex-col h-[600px]">
              <div className="px-6 py-4 border-b border-brand-primary/10 flex justify-between items-center bg-brand-primary/[0.02]">
                <h4 className="font-bold text-brand-primary dark:text-slate-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">description</span>
                  Contract Document
                </h4>
                <span className="text-xs text-brand-accent italic">Anonymized Mode Active</span>
              </div>
              <div className="p-8 overflow-y-auto text-slate-700 dark:text-slate-300 leading-relaxed text-sm space-y-4">
                <p className="font-bold">12. INDEMNIFICATION AND LIMITATION OF LIABILITY</p>
                <p>12.1 <mark className="bg-warning/20 px-1">Customer shall indemnify, defend and hold harmless Provider and its affiliates from and against any and all claims, losses, damages, liabilities, costs and expenses (including reasonable attorneys' fees) arising out of or relating to any third-party claim</mark> concerning: (a) Customer Content; (b) Customer's use of the Services; or (c) breach of this Agreement by Customer.</p>
                <p>12.2 EXCEPT FOR FRAUD OR WILLFUL MISCONDUCT, <mark className="bg-warning/20 px-1">PROVIDER'S AGGREGATE LIABILITY FOR ALL CLAIMS UNDER THIS AGREEMENT SHALL NOT EXCEED THE TOTAL FEES PAID BY CUSTOMER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.</mark> HOWEVER, CUSTOMER'S LIABILITY TO PROVIDER SHALL REMAIN UNLIMITED UNDER ALL CIRCUMSTANCES.</p>
                <p className="font-bold">13. INTELLECTUAL PROPERTY</p>
                <p>13.1 <mark className="bg-brand-accent/20 px-1">Provider owns all right, title, and interest in and to the Services and any feedback provided by Customer.</mark> Customer hereby assigns all right, title, and interest in and to any suggestions, enhancement requests, recommendations or other feedback to Provider.</p>
                <p className="font-bold">14. TERMINATION</p>
                <p>14.1 Either party may terminate for convenience with <mark className="bg-warning/20 px-1">90 days written notice</mark>, provided that Customer shall pay all remaining fees for the initial term upon such termination.</p>
                <div className="h-40 bg-slate-50 dark:bg-slate-800 rounded animate-pulse flex items-center justify-center text-brand-accent/40 text-xs text-center border border-dashed border-brand-primary/10">
                  REMAINDER OF TEXT BLURRED<br />FOR SECURITY
                </div>
              </div>
            </div>
            {/* Right: Risk Analysis */}
            <div className="flex flex-col gap-4 h-[600px] overflow-y-auto pr-2">
              <h4 className="font-bold text-brand-primary dark:text-slate-100 flex items-center gap-2 mb-2 sticky top-0 bg-bg-light dark:bg-bg-dark py-2 z-10">
                <span className="material-symbols-outlined text-warning">warning</span>
                Critical Risk Clauses (3)
              </h4>
              {/* Clause Card 1 */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border-l-4 border-warning border border-brand-primary/10 shadow-sm p-5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold text-warning bg-warning/5 px-2 py-0.5 rounded uppercase">High Risk</span>
                  <span className="text-xs text-brand-accent">Section 12.2</span>
                </div>
                <h5 className="font-bold text-sm mb-2">Unbalanced Liability Cap</h5>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  The provider has capped their liability at 12 months' fees, but requires the customer's liability to be unlimited. This is highly non-standard and creates massive exposure for your organization.
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-brand-primary text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/90">
                    <span className="material-symbols-outlined text-sm">chat_bubble</span>
                    Polite Negotiation Script
                  </button>
                  <button className="bg-brand-primary/5 text-brand-primary border border-brand-primary/10 p-2 rounded-lg hover:bg-brand-primary/10">
                    <span className="material-symbols-outlined text-sm">bookmark</span>
                  </button>
                </div>
              </div>
              {/* Clause Card 2 */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border-l-4 border-warning border border-brand-primary/10 shadow-sm p-5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold text-warning bg-warning/5 px-2 py-0.5 rounded uppercase">High Risk</span>
                  <span className="text-xs text-brand-accent">Section 12.1</span>
                </div>
                <h5 className="font-bold text-sm mb-2">Broad Customer Indemnification</h5>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Indemnification for "Customer's use of the Services" is overly broad and could include normal usage. This should be limited to "gross negligence" or "unauthorized use."
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-brand-primary text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/90">
                    <span className="material-symbols-outlined text-sm">chat_bubble</span>
                    Polite Negotiation Script
                  </button>
                  <button className="bg-brand-primary/5 text-brand-primary border border-brand-primary/10 p-2 rounded-lg hover:bg-brand-primary/10">
                    <span className="material-symbols-outlined text-sm">bookmark</span>
                  </button>
                </div>
              </div>
              {/* Clause Card 3 */}
              <div className="bg-white dark:bg-slate-900 rounded-xl border-l-4 border-brand-accent border border-brand-primary/10 shadow-sm p-5">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold text-brand-accent bg-brand-accent/5 px-2 py-0.5 rounded uppercase">Medium Risk</span>
                  <span className="text-xs text-brand-accent">Section 14.1</span>
                </div>
                <h5 className="font-bold text-sm mb-2">Termination Fee Penalty</h5>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  A 90-day notice is standard, but the requirement to pay all remaining fees for the term effectively removes the benefit of "Termination for Convenience."
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-brand-primary text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/90">
                    <span className="material-symbols-outlined text-sm">chat_bubble</span>
                    Polite Negotiation Script
                  </button>
                  <button className="bg-brand-primary/5 text-brand-primary border border-brand-primary/10 p-2 rounded-lg hover:bg-brand-primary/10">
                    <span className="material-symbols-outlined text-sm">bookmark</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-brand-primary/5 dark:bg-slate-800/50 p-6 rounded-xl border border-brand-primary/10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-brand-primary dark:text-slate-300">info</span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Analysis completed using AI Engine v4.2. Recommended for review by human counsel.</p>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none border border-brand-primary text-brand-primary dark:text-slate-100 font-bold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/5 transition-colors">
                <span className="material-symbols-outlined">picture_as_pdf</span>
                Download PDF Report
              </button>
              <button className="flex-1 sm:flex-none bg-brand-primary text-white font-bold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 hover:scale-[1.02] transition-transform">
                <span className="material-symbols-outlined">person_search</span>
                Connect with Expert
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
