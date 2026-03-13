"use client";

import Image from "next/image";
import Link from "next/link";

export default function QnAPage() {
  return (
    <div className="relative flex h-screen flex-col bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 overflow-hidden font-sans">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark px-6 py-3 shrink-0">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 text-brand-primary dark:text-slate-100">
            <div className="size-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">gavel</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">AI-Lawyer Expert Bridge</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-brand-primary" href="/dashboard">Analysis</Link>
            <Link className="text-brand-primary dark:text-slate-100 text-sm font-bold border-b-2 border-brand-primary" href="/qna">Q&A</Link>
            <Link className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-brand-primary" href="/monitoring">Vault</Link>
            <Link className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-brand-primary" href="#">Experts</Link>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-4 items-center">
          <label className="flex flex-col min-w-40 h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800">
              <div className="text-slate-500 flex items-center justify-center pl-4">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 placeholder:text-slate-500 px-3 text-sm" placeholder="Search documents..." />
            </div>
          </label>
          <div className="flex gap-2">
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
            </button>
            <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <span className="material-symbols-outlined text-[20px]">settings</span>
            </button>
          </div>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-brand-primary/20" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCKauoWJq7lDoz3iupKcl5_RL1k_x4NVu9DPkcVdxE8sYt2NOBQs5jeMmsx0cpdCHvsUDne1RTGeFFnZheYCmXba8HSpqtqhE9hIvmgmIRbYLHJdpfDReD0ky6f_GtxqA4pHzdIE0Uoa55LmSxZoN2SN5Hj8hYYHK-8AfsuLwMByFlSP7HM_MlTyRvLEGLRD-camGGtcJWQWE6xqJ1k0QXFuodZDRDyOlQCWrJWO_31vo51x-RurYXGNi8-YGdLVX13JU0Qw-PcgP4S")' }}></div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: History */}
        <aside className="w-72 bg-white dark:bg-bg-dark border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Contract History</h3>
            <div className="flex items-center gap-3 p-2 bg-brand-primary/5 rounded-lg border border-brand-primary/10">
              <div className="size-10 rounded bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div className="flex flex-col overflow-hidden">
                <p className="text-sm font-semibold truncate">Employment Contract 2024</p>
                <p className="text-xs text-slate-500">Analyzed 2h ago</p>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-brand-primary">shield</span>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">NDA - TechCorp Asia</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-brand-primary">house</span>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Lease Agreement - SF</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-brand-primary">handshake</span>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Service Terms (SaaS)</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-brand-primary">work</span>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Freelance Agreement</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer group">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-brand-primary">history</span>
              <p className="text-sm font-medium text-slate-500">View older archives...</p>
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900">
            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold hover:shadow-sm transition-all">
              <span className="material-symbols-outlined text-sm">upload_file</span>
              Analyze New File
            </button>
          </div>
        </aside>

        {/* Center: Interactive AI Chat Interface */}
        <section className="flex-1 flex flex-col bg-bg-light dark:bg-bg-dark relative">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-bg-dark flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold">Legal Q&A - Clause Analysis</h1>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                <span className="size-2 bg-green-500 rounded-full"></span>
                Deeply analyzing: Employment_Contract_2024.pdf
              </p>
            </div>
            <div className="flex gap-2">
              <button className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200">Summary</button>
              <button className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-primary text-white">Full Chat</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
            {/* AI Message */}
            <div className="flex items-start gap-4 max-w-[85%]">
              <div className="size-8 rounded-full bg-brand-primary flex items-center justify-center shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-white text-[18px]">smart_toy</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
                  <p className="text-sm leading-relaxed">
                    I've finished analyzing your **Employment Contract**. I found several critical clauses regarding <strong>termination notice periods</strong>, <strong>non-solicitation</strong>, and <strong>intellectual property rights</strong>.
                    <br /><br />
                    What would you like to know more about? I can explain the legal jargon or highlight potential risks.
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 px-1">AI Lawyer • Just now</span>
              </div>
            </div>
            {/* User Message */}
            <div className="flex items-start gap-4 max-w-[85%] self-end flex-row-reverse">
              <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-[18px]">person</span>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <div className="bg-brand-primary text-white p-4 rounded-xl rounded-tr-none shadow-md">
                  <p className="text-sm leading-relaxed">
                    What is the penalty for early termination if I resign within the first 6 months?
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 px-1">You • 2 min ago</span>
              </div>
            </div>
            {/* AI Message */}
            <div className="flex items-start gap-4 max-w-[85%]">
              <div className="size-8 rounded-full bg-brand-primary flex items-center justify-center shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-white text-[18px]">smart_toy</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
                  <p className="text-sm leading-relaxed">
                    According to **Section 8.2 (Early Termination)** of your document:
                    <br /><br />
                    If you resign within the first 6 months (the "Probationary Period"), there is no financial penalty, but you are required to provide <strong>2 weeks' written notice</strong>.
                    <br /><br />
                    However, if the company provided a <span className="text-brand-primary dark:text-slate-300 font-bold underline">sign-on bonus</span>, you may be required to repay 100% of it as per Section 3.4.
                    <br /><br />
                    <span className="text-xs italic text-slate-500">Disclaimer: This is an AI analysis, not formal legal advice.</span>
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex gap-2">
                    <button className="text-xs font-medium text-brand-primary dark:text-slate-300 flex items-center gap-1 hover:underline">
                      <span className="material-symbols-outlined text-sm">content_copy</span> Copy
                    </button>
                    <button className="text-xs font-medium text-brand-primary dark:text-slate-300 flex items-center gap-1 hover:underline">
                      <span className="material-symbols-outlined text-sm">find_in_page</span> See in Doc
                    </button>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 px-1">AI Lawyer • 1 min ago</span>
              </div>
            </div>
          </div>
          {/* Input Area */}
          <div className="p-6 bg-white dark:bg-bg-dark border-t border-slate-200 dark:border-slate-800">
            <div className="relative flex items-center">
              <textarea className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-white focus:ring-brand-primary focus:border-brand-primary pr-24 py-3 px-4 resize-none h-14" placeholder="Ask about specific clauses or risks..."></textarea>
              <div className="absolute right-2 flex gap-1">
                <button className="p-2 text-slate-400 hover:text-brand-primary">
                  <span className="material-symbols-outlined">attach_file</span>
                </button>
                <button className="p-2 bg-brand-primary text-white rounded-lg shadow-sm hover:opacity-90 transition-opacity">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-widest">Suggestions:</span>
              <button className="text-[11px] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50">Notice period?</button>
              <button className="text-[11px] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50">Non-compete scope?</button>
              <button className="text-[11px] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50">IP ownership?</button>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Verified Expert Matching */}
        <aside className="w-80 bg-white dark:bg-bg-dark border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <span className="material-symbols-outlined text-brand-primary">verified</span>
              Expert Matching
            </h3>
            <p className="text-xs text-slate-500 mt-1">Specialists for Labor & Employment Law based on your contract.</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Expert Card 1 */}
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-brand-primary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-lg bg-center bg-cover border border-slate-200 dark:border-slate-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBuoL5Xn3uRL6gYDXocUc1tbg4NpRT6CWDQtdncEsSBZUCwrTYt_qB7BsNaNQXqrTAtVXbi6mxEfzlFeJLQMgB5SLTguDgS6BjfTsy3EaLlHBNZA3RKL28nddKOGAhINPdmQi_ECRLbk_-Pe2gZSjI3yinULfx0JtrqhcpC3X1P04S54rz7vLQdj6MLI9x2Og2uO5lF7UrHlvsZsarr320q0TOiSjC1Od5DXn1BOsvjDD1lYJYSH3KneA5lCEzpguq3PVLIMm1heP2O")' }}></div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-sm font-bold truncate">Sarah Jenkins, Esq.</h4>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-yellow-500 fill-1">star</span>
                    <span className="text-xs font-bold">4.9</span>
                    <span className="text-[10px] text-slate-400">(124 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-medium">Labor Law</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-medium">Tech Sector</span>
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 italic">"Expert in restrictive covenants and CA employment law."</p>
              <button className="mt-4 w-full bg-brand-primary text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/90">
                <span className="material-symbols-outlined text-[16px]">share_reviews</span>
                Share Report & Consult
              </button>
            </div>
            {/* Expert Card 2 */}
            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-brand-primary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-lg bg-center bg-cover border border-slate-200 dark:border-slate-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6C80x6jGQjK6j8sqSm_o_v7Cs0c3gp7j3vLQFSM1yKFZi81eS9tWn-uvPthJNh0tdPzCTeF_z55qxDNbCNav7A3gkH3hUBVqSp2kVNcT7jRkSpfvAGKCgYYdnei2EFBSn37t7UH9wvMTdzFOZ8YOJfaFVEOUqUB87rxYBeThg8-itAyXMEArVxfSYJjmZCbLizSkbIkJ2IzP9KAT737JYyWH9wXVgRPlf8qG0Fumfn53Zzz4s1N0f18AskYXRi9XC3UoE9S8LIeza")' }}></div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-sm font-bold truncate">Michael Chen</h4>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-yellow-500 fill-1">star</span>
                    <span className="text-xs font-bold">4.8</span>
                    <span className="text-[10px] text-slate-400">(89 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-medium">Executive Comp</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-medium">Negotiation</span>
              </div>
              <button className="mt-4 w-full border border-brand-primary text-brand-primary dark:text-slate-300 text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-primary/5">
                <span className="material-symbols-outlined text-[16px]">share_reviews</span>
                Share Report & Consult
              </button>
            </div>
            {/* Invite Info */}
            <div className="p-4 bg-brand-primary/5 rounded-xl border border-dashed border-brand-primary/20">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-brand-primary text-[20px]">info</span>
                <div>
                  <p className="text-xs font-bold text-brand-primary">Secure Report Sharing</p>
                  <p className="text-[10px] text-slate-500 mt-1">Sharing the report allows experts to see the AI's risk flags and contract summary before your session.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 mt-auto border-t border-slate-100 dark:border-slate-800">
            <button className="w-full text-xs font-bold text-slate-500 hover:text-brand-primary flex items-center justify-center gap-1">
              View All Experts
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
