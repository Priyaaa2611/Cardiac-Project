
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Zap, BarChart3, Fingerprint, Heart, Search, ShieldCheck } from 'lucide-react';
import Heart3D from '../components/Heart3D';
import ECGWave from '../components/ECGWave';

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-32">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            AI-Powered Cardiac Analysis
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
            Explainable AI-<br />Based <br />
            <span className="bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Cardiac Disease Prediction
            </span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
            Using Integrated ECG and TMT Data for accurate heart disease risk assessment with transparent AI explanations and personalized recommendations.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link 
              to="/predict" 
              className="px-10 py-5 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white rounded-xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-rose-500/20 group"
            >
              Start Prediction
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="w-40 h-14 bg-white rounded-xl flex items-center justify-center opacity-90 cursor-not-allowed">
              {/* Placeholder for the secondary white button from screenshot */}
            </div>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]" />
          <Heart3D intensity="medium" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-y border-white/5 py-16">
        <div>
          <h2 className="text-5xl font-black mb-2">99%</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Accuracy</p>
        </div>
        <div>
          <h2 className="text-5xl font-black mb-2">6+</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Disease Types</p>
        </div>
        <div>
          <h2 className="text-5xl font-black mb-2">15+</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Parameters</p>
        </div>
      </section>

      {/* ECG Live Section */}
      <section className="space-y-12">
        <ECGWave />
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black">Comprehensive Cardiac Analysis</h2>
          <p className="text-slate-400 leading-relaxed">
            Our system combines advanced AI algorithms with medical expertise to provide accurate, explainable predictions for various cardiac conditions.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard 
          icon={<Activity className="w-6 h-6 text-rose-500" />}
          title="ECG Analysis"
          description="Advanced 12-lead ECG parameter analysis"
        />
        <FeatureCard 
          icon={<Heart className="w-6 h-6 text-sky-400" />}
          title="TMT Integration"
          description="Comprehensive treadmill test data integration"
        />
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-purple-400" />}
          title="Explainable AI"
          description="Understand how predictions are made"
        />
        <FeatureCard 
          icon={<BarChart3 className="w-6 h-6 text-emerald-400" />}
          title="PDF Reports"
          description="Complete downloadable analysis reports"
        />
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-br from-rose-950/40 to-indigo-950/40 border border-white/10 rounded-[3rem] p-16 text-center space-y-8">
        <h2 className="text-5xl font-black">Ready to Check Your Heart Health?</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Get started with our AI-powered cardiac disease prediction system. Enter your ECG and TMT data to receive a comprehensive analysis report.
        </p>
        <Link 
          to="/predict" 
          className="inline-flex items-center gap-3 px-12 py-5 bg-white text-slate-950 rounded-xl font-bold hover:bg-slate-100 transition-all shadow-2xl active:scale-95 group"
        >
          Start Free Analysis
          <Heart className="w-5 h-5 group-hover:fill-rose-500 group-hover:text-rose-500 transition-all" />
        </Link>
      </section>

      <div className="text-center text-slate-500 text-sm pb-12">
        <p>Explainable AI-Based Cardiac Disease Prediction System</p>
        <p>Using Integrated ECG and TMT Data Analysis</p>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-900/40 border border-white/5 p-10 rounded-3xl hover:border-white/20 transition-all group hover:-translate-y-1">
    <div className="bg-slate-800/50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

export default Home;
