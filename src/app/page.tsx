"use client";

import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Navigation */}
      <header className="flex items-center justify-between border-b border-brand-primary/10 px-6 py-4 lg:px-20 bg-bg-light dark:bg-bg-dark sticky top-0 z-50">
        <div className="flex items-center gap-2 text-brand-primary dark:text-slate-100">
          <span className="material-symbols-outlined text-3xl font-bold">shield_with_heart</span>
          <h2 className="text-xl font-bold leading-tight tracking-tight">AI-Lawyer</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-medium hover:text-brand-primary/70 transition-colors" href="/dashboard">Dashboard</Link>
          <Link className="text-sm font-medium hover:text-brand-primary/70 transition-colors" href="/monitoring">Monitoring</Link>
          <Link className="text-sm font-medium hover:text-brand-primary/70 transition-colors" href="/qna">Q&A</Link>
          <Link className="text-sm font-medium hover:text-brand-primary/70 transition-colors" href="#">FAQ</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:flex h-10 items-center justify-center rounded-lg px-4 bg-brand-primary/10 text-brand-primary dark:text-slate-100 text-sm font-bold">
            Log In
          </button>
          <button className="flex h-10 items-center justify-center rounded-lg px-5 bg-brand-primary text-white text-sm font-bold hover:bg-brand-primary/90 transition-all shadow-md">
            Get Started
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary dark:text-slate-100 px-3 py-1 rounded-full w-fit text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                Secured by Military-Grade Encryption
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-slate-100">
                Your AI Guardian for Every <span className="text-brand-primary italic">Contract</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                Prevent legal risks with AI-powered anonymization and instant expert matching. Secure, fast, and reliable legal intelligence that stays under your control.
              </p>
            </div>
            {/* Secure Dropzone/Upload Area */}
            <div className="flex flex-col gap-3">
              <label className="group relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-brand-primary/20 rounded-xl bg-white dark:bg-slate-800/50 hover:bg-brand-primary/5 hover:border-brand-primary transition-all cursor-pointer">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                  <div className="mb-3 rounded-full bg-brand-primary/10 p-3 text-brand-primary">
                    <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                  </div>
                  <p className="mb-1 text-sm font-bold text-slate-900 dark:text-slate-100">Drop your contract here</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">PDF, DOCX, or TXT (Max 25MB)</p>
                </div>
                <input className="hidden" type="file" />
              </label>
              <button className="w-full flex h-14 items-center justify-center rounded-xl bg-brand-primary text-white text-lg font-bold shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Analyze & Secure Now
              </button>
              <div className="flex items-center justify-center gap-4 py-2 opacity-70">
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <span className="material-symbols-outlined text-sm text-green-600">security</span>
                  Data Destroyed Post-Analysis
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <span className="material-symbols-outlined text-sm text-green-600">encrypted</span>
                  256-bit AES Encryption
                </div>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 bg-brand-primary/5 rounded-full blur-3xl"></div>
            <div className="relative bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-2xl border border-brand-primary/5">
              <div className="bg-brand-primary/5 rounded-lg overflow-hidden h-[450px]" style={{
                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3UvLAofJo7zncaQxWqhfvdeA1ttor4zzCbxSBvAysn8tYumKvhg3ryVak3T0OEQ8T2YpFQT9bRNBVqQ5JYHED7h8U7vM8LGdNrZrumeyVfCv7yOBiNsJBQXLJFXMmNmap2fq9rqqGFRR4X5epFsCOS9fUZpRkGo5G1cIxL_wnOGlM1r3gAwc70LCARDsaF7QYmWoPpmZIuh0OmmY9Zq57LEaoeINl5g0rAHWrxrAdbC_9wRP48Bf4k9_NktB2-miwwyGSLdhZG8B4")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-brand-primary/5 max-w-xs">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-green-100 text-green-700 p-2 rounded-full">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                  </div>
                  <div className="text-sm font-bold">Analysis Complete</div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">3 High-risk clauses identified and anonymized. Guardian system activated for ongoing monitoring.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Value Props Section */}
        <section className="bg-white dark:bg-slate-900/50 py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Advanced Protection Ecosystem</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">Our multi-layered approach ensures that your legal documents are not just analyzed, but actively protected 24/7.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Risk Prevention */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl border border-brand-primary/10 bg-bg-light dark:bg-bg-dark hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 rounded-xl bg-brand-primary text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">lock_reset</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Risk Prevention</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Full data anonymization engine identifies PII (Personally Identifiable Information) and redacts it before any analysis occurs.</p>
                </div>
                <ul className="mt-auto space-y-2 text-sm font-medium text-slate-500">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Auto-PII Redaction</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Local-first Processing</li>
                </ul>
              </div>
              {/* 24/7 Monitoring */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl border border-brand-primary/10 bg-bg-light dark:bg-bg-dark hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 rounded-xl bg-brand-primary text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">monitoring</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">24/7 Monitoring</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Our Guardian system tracks external legal changes and deadlines within your documents, alerting you instantly to new risks.</p>
                </div>
                <ul className="mt-auto space-y-2 text-sm font-medium text-slate-500">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Deadline Alerts</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Regulatory Updates</li>
                </ul>
              </div>
              {/* Collective Intelligence */}
              <div className="flex flex-col gap-6 p-8 rounded-2xl border border-brand-primary/10 bg-bg-light dark:bg-bg-dark hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 rounded-xl bg-brand-primary text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">hub</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Collective Intelligence</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Access a decentralized database of predatory clauses and blacklisted entities curated by global legal experts.</p>
                </div>
                <ul className="mt-auto space-y-2 text-sm font-medium text-slate-500">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Clause Benchmarking</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-brand-primary text-lg">check</span> Blacklist Verification</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">Streamlined Security Workflow</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">We've simplified complex legal analysis into three seamless steps, ensuring maximum speed without compromising on depth.</p>
              <div className="inline-flex items-center gap-4 p-4 rounded-xl bg-brand-primary text-white">
                <span className="material-symbols-outlined text-3xl">auto_delete</span>
                <div>
                  <p className="font-bold text-sm">Privacy Badge</p>
                  <p className="text-xs opacity-80">Data destroyed immediately after analysis</p>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 grid gap-12 relative">
              {/* Step 1 */}
              <div className="flex gap-6 relative">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xl relative z-10 shrink-0">1</div>
                  <div className="w-0.5 grow bg-brand-primary/20"></div>
                </div>
                <div className="pb-12">
                  <h4 className="text-xl font-bold mb-2">Secure Upload & Anonymize</h4>
                  <p className="text-slate-600 dark:text-slate-400">Your document is encrypted locally and stripped of sensitive personal information before hitting our processing engine.</p>
                  <div className="mt-4 flex gap-2">
                    <span className="text-xs font-bold px-2 py-1 rounded bg-slate-200 dark:bg-slate-800">AES-256</span>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-slate-200 dark:bg-slate-800">Zero-Log Policy</span>
                  </div>
                </div>
              </div>
              {/* Step 2 */}
              <div className="flex gap-6 relative">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xl relative z-10 shrink-0">2</div>
                  <div className="w-0.5 grow bg-brand-primary/20"></div>
                </div>
                <div className="pb-12">
                  <h4 className="text-xl font-bold mb-2">AI-Powered Risk Analysis</h4>
                  <p className="text-slate-600 dark:text-slate-400">Our proprietary LLM scans for hidden obligations, predatory language, and deviations from industry standards.</p>
                  <div className="mt-4 flex gap-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand-primary">
                      <span className="material-symbols-outlined text-sm">psychology</span>
                      Logic Verification
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-brand-primary">
                      <span className="material-symbols-outlined text-sm">gavel</span>
                      Jurisdiction Check
                    </div>
                  </div>
                </div>
              </div>
              {/* Step 3 */}
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xl relative z-10 shrink-0">3</div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Guardian Report & Matching</h4>
                  <p className="text-slate-600 dark:text-slate-400">Receive a plain-English report with a risk score. If critical issues are found, we match you with a specialized attorney in seconds.</p>
                  <button className="mt-6 text-sm font-bold text-brand-primary flex items-center gap-2 hover:underline">
                    View sample report <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust / Social Proof Section */}
        <section className="bg-brand-primary py-20 px-6 text-white text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
            <span className="material-symbols-outlined text-6xl">verified</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Trusted by 5,000+ Legal Professionals</h2>
            <p className="text-lg opacity-80">Join the growing community of proactive individuals and businesses who never sign without a guardian.</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale brightness-200">
              <div className="text-xl font-bold italic tracking-widest uppercase">Lexington</div>
              <div className="text-xl font-bold italic tracking-widest uppercase">TrustPath</div>
              <div className="text-xl font-bold italic tracking-widest uppercase">Verisign</div>
              <div className="text-xl font-bold italic tracking-widest uppercase">LegalHub</div>
            </div>
            <button className="mt-8 px-10 h-16 rounded-xl bg-white text-brand-primary text-lg font-black hover:scale-105 transition-all shadow-2xl">
              Protect Your First Contract
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-bg-light dark:bg-bg-dark border-t border-brand-primary/10 py-12 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-2 text-brand-primary dark:text-slate-100">
              <span className="material-symbols-outlined text-3xl font-bold">shield_with_heart</span>
              <h2 className="text-xl font-bold leading-tight tracking-tight">AI-Lawyer</h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Democratizing legal protection through artificial intelligence and decentralized intelligence networks.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h5 className="font-bold text-sm">Product</h5>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Analyzer</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Guardian AI</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Pricing</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-bold text-sm">Security</h5>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Privacy Policy</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Data Deletion</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Compliance</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-bold text-sm">Support</h5>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Contact Us</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">Legal Network</Link>
              <Link className="text-sm text-slate-500 hover:text-brand-primary transition-colors" href="#">API Docs</Link>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-brand-primary/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">© 2024 AI-Lawyer Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="text-slate-400 hover:text-brand-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-xl">share</span>
            </Link>
            <Link className="text-slate-400 hover:text-brand-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-xl">public</span>
            </Link>
            <Link className="text-slate-400 hover:text-brand-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-xl">mail</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
