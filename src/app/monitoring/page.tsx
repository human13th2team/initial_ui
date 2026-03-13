"use client";

import Image from "next/image";
import Link from "next/link";

export default function MonitoringPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between border-b border-brand-primary/10 bg-white dark:bg-bg-dark px-6 md:px-10 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 text-brand-primary dark:text-brand-primary/90">
            <span className="material-symbols-outlined text-3xl font-bold">shield_with_heart</span>
            <h2 className="text-lg font-bold tracking-tight">Guardian Monitoring</h2>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            <Link className="text-sm font-semibold text-brand-primary/70 hover:text-brand-primary border-b-2 border-brand-primary pb-1" href="/monitoring">Dashboard</Link>
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-primary transition-colors" href="#">Insights</Link>
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-primary transition-colors" href="#">Deadlines</Link>
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-primary transition-colors" href="#">Settings</Link>
          </nav>
        </div>
        <div className="flex flex-1 justify-end gap-4 md:gap-8">
          <label className="hidden sm:flex flex-col min-w-40 h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-slate-100 dark:bg-slate-800 border border-transparent focus-within:border-brand-primary/30 transition-all">
              <div className="text-slate-500 flex items-center justify-center pl-3">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input className="bg-transparent border-none focus:ring-0 w-full text-sm px-2" placeholder="Search contracts..." type="text" />
            </div>
          </label>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="bg-brand-primary/20 bg-cover bg-center rounded-full size-10 border-2 border-brand-primary/10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDdpoZCUMfTr0Yp4mu6egL-qR880uRk4ZQRyp5XAsHcydOQYl_JReHOqWvKpYU2Q1GNNK79tbkT36E_mwtEUaXm6qh4YP15yJL3CnXFCJOC5KPuAAzV1zmbb_pq8XCV2Sp2U3-qjQuskyz_KuAMniXCITJe4SBBZ_6T-TOzgFZhLz7oAgXed6nZl-5Tw1FmU6zl3Vt0N5n3yx3U4c1Q_crfNYLj-RfYTWti95AziuXRuloC-X2w33NbjRLNVm1XiGOeiM3aviEJNd1a")' }}></div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 md:px-10 py-8 max-w-[1440px] mx-auto w-full">
        {/* Hero Section & Summary Stats */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">AI-Lawyer Guardian</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time risk oversight and portfolio intelligence.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-brand-primary text-white rounded-lg font-semibold text-sm hover:opacity-90 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">upload_file</span> Import New
              </button>
              <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg font-semibold text-sm hover:bg-slate-50 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">ios_share</span> Export
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <p className="text-slate-500 text-sm font-medium">Active Contracts</p>
                <span className="material-symbols-outlined text-brand-primary bg-brand-primary/10 p-1.5 rounded-lg text-lg">description</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight">1,284</span>
                <span className="text-emerald-500 text-xs font-bold">+5.2%</span>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <p className="text-slate-500 text-sm font-medium">Critical Warnings</p>
                <span className="material-symbols-outlined text-amber-500 bg-amber-500/10 p-1.5 rounded-lg text-lg">warning</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight">12</span>
                <span className="text-rose-500 text-xs font-bold">-2.1%</span>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <p className="text-slate-500 text-sm font-medium">Portfolio Risk Score</p>
                <span className="material-symbols-outlined text-brand-primary bg-brand-primary/10 p-1.5 rounded-lg text-lg">analytics</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight">A+</span>
                <span className="text-slate-400 text-xs font-medium">Stable</span>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <p className="text-slate-500 text-sm font-medium">Compliance Score</p>
                <span className="material-symbols-outlined text-emerald-500 bg-emerald-500/10 p-1.5 rounded-lg text-lg">verified</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight">94.8%</span>
                <span className="text-rose-500 text-xs font-bold">-0.4%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Active Monitoring Dashboard */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">Active Contracts Monitoring</h3>
                <button className="text-brand-primary text-sm font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-xs uppercase text-slate-400 font-bold bg-slate-50/30 dark:bg-slate-800/20">
                    <tr>
                      <th className="px-6 py-3">Contract Name</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Risk Level</th>
                      <th className="px-6 py-3">Next Trigger Date</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Global Tech MSA 2024</span>
                          <span className="text-xs text-slate-500">Service Agreement • v1.4</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-[10px] font-bold uppercase rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">Active</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="size-2 rounded-full bg-emerald-500"></div>
                          <span className="text-sm">Low</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">Oct 24, 2024</span>
                          <span className="text-xs text-amber-600 font-medium">Payment Due in 5 Days</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="material-symbols-outlined text-slate-400 hover:text-brand-primary transition-colors">more_vert</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Cloud Hosting SLA</span>
                          <span className="text-xs text-slate-500">Infrastructure • Amazon Web Svcs</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-[10px] font-bold uppercase rounded bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400">Warning</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="size-2 rounded-full bg-rose-500"></div>
                          <span className="text-sm">Critical</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">Oct 19, 2024</span>
                          <span className="text-xs text-rose-600 font-bold italic">Renewal Auto-Trigger</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="material-symbols-outlined text-slate-400 hover:text-brand-primary transition-colors">more_vert</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Commercial Lease - HQ</span>
                          <span className="text-xs text-slate-500">Property • 45 Main St</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-[10px] font-bold uppercase rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">Active</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="size-2 rounded-full bg-amber-500"></div>
                          <span className="text-sm">Medium</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">Nov 01, 2024</span>
                          <span className="text-xs text-slate-500">Rent Adjustment Review</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="material-symbols-outlined text-slate-400 hover:text-brand-primary transition-colors">more_vert</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">Talent Acquisition NDA</span>
                          <span className="text-xs text-slate-500">HR • Confidentiality</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-[10px] font-bold uppercase rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400">Review</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="size-2 rounded-full bg-emerald-500"></div>
                          <span className="text-sm">Low</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">Oct 28, 2024</span>
                          <span className="text-xs text-slate-500">Exclusivity Period End</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="material-symbols-outlined text-slate-400 hover:text-brand-primary transition-colors">more_vert</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Industry Risk Trends Chart */}
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-800 dark:text-white">Industry Risk Trends</h3>
                  <span className="text-[10px] font-bold bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded-full">LIVE DATA</span>
                </div>
                <div className="flex items-end justify-between h-40 gap-2 mb-4">
                  <div className="w-full bg-brand-primary/20 rounded-t-lg relative group h-[40%]">
                    <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="w-full bg-brand-primary/20 rounded-t-lg relative group h-[65%]">
                    <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="w-full bg-brand-primary/20 rounded-t-lg relative group h-[85%]">
                    <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="w-full bg-brand-primary/20 rounded-t-lg relative group h-[55%]">
                    <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="w-full bg-brand-primary/20 rounded-t-lg relative group h-[70%]">
                    <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                  </div>
                  <div className="w-full bg-brand-primary rounded-t-lg relative h-[95%]">
                  </div>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                  <span className="text-brand-primary">Oct</span>
                </div>
              </div>
              {/* Top Toxic Clauses List */}
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-800 dark:text-white">Toxic Clauses Detected</h3>
                  <button className="material-symbols-outlined text-slate-400 text-xl">info</button>
                </div>
                <p className="text-xs text-slate-500 mb-4 italic">Anonymized collective industry data for this month.</p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Unilateral Termination</span>
                      <span className="text-rose-500 font-bold">42% Increase</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-rose-500 h-full w-[85%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Indemnity Capped Below 1x</span>
                      <span className="text-amber-500 font-bold">28% Stable</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full w-[60%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Hidden Governing Laws</span>
                      <span className="text-emerald-500 font-bold">12% Decrease</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[35%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Right Column: Deadlines & Quick Info */}
          <div className="lg:col-span-4 space-y-8">
            {/* Legal Deadlines Calendar/List */}
            <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-brand-primary text-white">
                <h3 className="font-bold text-sm">Upcoming Deadlines</h3>
                <span className="material-symbols-outlined text-lg">calendar_today</span>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex gap-4 items-start border-l-2 border-rose-500 pl-4 py-1">
                  <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded min-w-[48px]">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Oct</span>
                    <span className="text-lg font-black text-slate-800 dark:text-slate-200">19</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">SLA Renewal Deadline</h4>
                    <p className="text-xs text-slate-500 mt-1">Amazon Cloud Hosting Services</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start border-l-2 border-amber-500 pl-4 py-1">
                  <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded min-w-[48px]">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Oct</span>
                    <span className="text-lg font-black text-slate-800 dark:text-slate-200">22</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">Compliance Filing Q3</h4>
                    <p className="text-xs text-slate-500 mt-1">Internal Audit - EMEA Region</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start border-l-2 border-emerald-500 pl-4 py-1 opacity-60">
                  <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded min-w-[48px]">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Oct</span>
                    <span className="text-lg font-black text-slate-800 dark:text-slate-200">25</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">Patent Renewal (US)</h4>
                    <p className="text-xs text-slate-500 mt-1">Ref ID: P-20334-X</p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
                <button className="w-full py-2 border border-brand-primary/20 text-brand-primary font-bold text-xs rounded-lg hover:bg-brand-primary hover:text-white transition-all uppercase tracking-wider">
                  Sync with Outlook / Google
                </button>
              </div>
            </section>
            {/* AI Guardian Insight Panel */}
            <div className="bg-gradient-to-br from-brand-primary to-brand-primary/80 rounded-xl p-6 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[120px]">smart_toy</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">Guardian Suggestion</span>
                </div>
                <h4 className="text-lg font-bold mb-3 leading-snug">New Industry Precedent detected for SaaS.</h4>
                <p className="text-sm text-brand-primary/10 bg-white/10 rounded-lg p-3 backdrop-blur-sm mb-4">
                  A shift toward 2x annual fee caps is trending in Fintech. 4 of your active contracts are currently at 1x.
                </p>
                <button className="bg-white text-brand-primary px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-100 transition-colors">
                  Draft Amendment
                </button>
              </div>
            </div>
            {/* Recent Activity */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-slate-800 dark:text-white mb-4">Activity Log</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-emerald-500 text-sm mt-1">check_circle</span>
                  <div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">Auto-renew disabled</p>
                    <p className="text-xs text-slate-500">Global Tech MSA • 2h ago</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-brand-primary text-sm mt-1">sync</span>
                  <div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">Docusign integration sync</p>
                    <p className="text-xs text-slate-500">System • 5h ago</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-amber-500 text-sm mt-1">warning</span>
                  <div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">Risk warning triggered</p>
                    <p className="text-xs text-slate-500">SLA Contract • 1d ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
