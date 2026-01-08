
import React from 'react';
import { FileText, Search, Filter, ArrowRight } from 'lucide-react';

const Reports: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-2">Diagnostic Archives</h2>
          <p className="text-slate-400">Manage and review your patient cardiovascular assessments</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search by ID or Patient..."
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:border-sky-500 transition-all w-64"
            />
          </div>
          <button className="p-2 glass rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="glass rounded-[2rem] border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Report ID</th>
                <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Level</th>
                <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Biomarkers</th>
                <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-sky-500/10 rounded-lg text-sky-400">
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-sm text-slate-300">#C942-{123 + i}X</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-400">Oct {20 - i}, 2024</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      i === 1 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                      i === 2 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {i === 1 ? 'Low Risk' : i === 2 ? 'Moderate' : 'High Risk'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-2">
                       <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400">ECG</span>
                       <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400">TMT</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-sky-400 hover:text-sky-300 font-bold text-sm flex items-center gap-1 ml-auto group-hover:translate-x-1 transition-all">
                      View Results <ArrowRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-12 text-center bg-white/[0.01]">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
              <ClipboardList className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-lg font-bold mb-2">No active database connected</h3>
            <p className="text-slate-500 max-w-xs mx-auto text-sm">Real-time reports are generated session-wise. Enable cloud sync to persist diagnostic data permanently.</p>
        </div>
      </div>
    </div>
  );
};

const ClipboardList: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);

export default Reports;
