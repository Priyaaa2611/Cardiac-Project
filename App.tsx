
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Heart, 
  Activity, 
  FileText, 
  Home as HomeIcon, 
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  BrainCircuit,
  Settings
} from 'lucide-react';
import Home from './pages/Home';
import Predictor from './pages/Predictor';
import Reports from './pages/Reports';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col medical-grid">
        {/* Navigation - Matching Screenshot 1 */}
        <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-rose-500/10 p-2 rounded-xl group-hover:bg-rose-500/20 transition-colors">
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-white">
                Cardiac AI
              </h1>
            </Link>

            <div className="hidden md:flex items-center gap-3">
              <NavLink to="/" icon={<HomeIcon className="w-4 h-4" />} label="Home" />
              <NavLink to="/predict" icon={<Activity className="w-4 h-4" />} label="Predict" />
              <NavLink to="/reports" icon={<FileText className="w-4 h-4" />} label="Reports" />
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predictor />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-slate-950/50 border-t border-white/5 py-12 px-6 mt-32">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
            <div className="flex items-center gap-3">
              <BrainCircuit className="w-6 h-6 text-rose-500" />
              <h2 className="text-xl font-black">Explainable Cardiac Intelligence</h2>
            </div>
            <p className="text-slate-500 max-w-xl text-sm leading-relaxed">
              CardiAI integrates real-world ECG and stress test metrics with medical-grade generative AI 
              to provide transparent, explainable health risk indicators.
            </p>
            <div className="flex gap-12 text-xs font-bold uppercase tracking-widest text-slate-600">
               <span className="hover:text-rose-500 transition-colors cursor-pointer">HIPAA Compliance</span>
               <span className="hover:text-rose-500 transition-colors cursor-pointer">Clinical Research</span>
               <span className="hover:text-rose-500 transition-colors cursor-pointer">Data Privacy</span>
            </div>
            <div className="pt-8 border-t border-white/5 w-full text-[10px] text-slate-700">
              © 2024 CardiAI Research Group • For Professional & Educational Use Only
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

const NavLink: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-2.5 text-sm font-bold transition-all px-5 py-2.5 rounded-xl ${
        isActive 
          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
          : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
      }`}
    >
      {icon}
      {label}
    </Link>
  );
};

export default App;
