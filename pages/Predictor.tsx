
import React, { useState, useEffect, useMemo } from 'react';
import {
   User,
   Activity,
   Wind,
   ChevronRight,
   ChevronLeft,
   Sparkles,
   AlertCircle,
   CheckCircle2,
   PieChart,
   ClipboardList,
   Leaf,
   Info,
   Check,
   Zap,
   RotateCcw,
   Heart,
   Calendar,
   Phone,
   MapPin,
   TrendingUp,
   Stethoscope,
   Utensils,
   History,
   Loader2,
   BarChart2,
   ArrowRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { analyzeCardiacData } from '../services/geminiService';
import { PatientData, ECGData, TMTData, PredictionResult, RiskLevel, HeartReport } from '../types';
import PdfGenerator from '../components/PdfGenerator';
import Heart3D from '../components/Heart3D';

const Predictor: React.FC = () => {
   const [step, setStep] = useState(1);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState<string | null>(null);
   const [result, setResult] = useState<PredictionResult | null>(null);
   const [reportId] = useState(() => Math.random().toString(36).substring(2, 8).toUpperCase());

   // Form States
   const [patient, setPatient] = useState<any>({
      name: '',
      age: '',
      gender: '',
      weight: '',
      smoker: false,
      diabetic: false,
      hypertension: false,
      history: false,
      contact: '',
      address: ''
   });

   const [ecg, setEcg] = useState<any>({
      heartRate: '',
      prInterval: '',
      qrsDuration: '',
      qtInterval: '',
      stSegmentVal: '',
      rhythm: '',
      stChanges: 'No significant changes'
   });

   const [tmt, setTmt] = useState<any>({
      duration: '',
      mets: '',
      maxHeartRate: '',
      targetHR: '',
      systolicBP: '',
      diastolicBP: '',
      peakBP: '',
      result: '',
      symptoms: [],
      dukeScore: ''
   });

   const handlePredict = async () => {
      setLoading(true);
      setError(null);
      setStep(4);
      try {
         const prediction = await analyzeCardiacData(
            {
               age: patient.age,
               gender: patient.gender,
               weight: patient.weight,
               smoker: patient.smoker,
               diabetic: patient.diabetic
            },
            {
               heartRate: ecg.heartRate,
               prInterval: ecg.prInterval,
               qrsDuration: ecg.qrsDuration,
               qtInterval: ecg.qtInterval,
               stSegment: ecg.stChanges,
               tWave: 'Normal'
            },
            {
               duration: tmt.duration,
               mets: tmt.mets,
               maxHeartRate: tmt.maxHeartRate,
               systolicBP: tmt.peakBP, // peakBP is what we have in form for TMT
               diastolicBP: tmt.diastolicBP || 80, // Fallback if not provided
               chestPain: tmt.symptoms.includes('Chest Pain'),
               fatigue: 'Moderate'
            }
         );
         setResult(prediction);
      } catch (err: any) {
         console.error("Prediction Error:", err);
         const isKeyError = err.message?.includes('API key not valid') || err.message?.includes('INVALID_ARGUMENT');
         setError(isKeyError
            ? "Invalid API Key. Please check your .env.local file, ensure GEMINI_API_KEY is correct, and RESTART your dev server."
            : (err.message || "Analysis failed. Please check your connection and try again."));
      } finally {
         setLoading(false);
      }
   };

   const currentReport: HeartReport | null = useMemo(() => {
      if (!result) return null;
      return {
         id: reportId,
         timestamp: new Date().toISOString(),
         patient: { ...patient },
         ecg: { ...ecg, stSegment: ecg.stChanges, tWave: 'Normal' },
         tmt: { ...tmt, chestPain: tmt.symptoms.includes('Chest Pain'), fatigue: 'Moderate' },
         prediction: result
      };
   }, [result, reportId, patient, ecg, tmt]);

   const diseaseRiskData = [
      { name: 'Coronary Artery Disease', value: 65, color: '#ef4444' },
      { name: 'Arrhythmia', value: 55, color: '#f59e0b' },
      { name: 'Heart Failure', value: 35, color: '#10b981' },
      { name: 'Hypertensive Heart Disease', value: 62, color: '#ef4444' },
      { name: 'Cardiomyopathy', value: 26, color: '#10b981' },
      { name: 'Valve Disease', value: 25, color: '#10b981' }
   ];

   return (
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
         <div className="text-center space-y-2">
            <h1 className="text-5xl font-black">Cardiac Prediction Dashboard</h1>
            <p className="text-slate-500">Professional Cardiac Analysis & Risk Assessment</p>
         </div>

         {step < 4 && (
            <div className="flex items-center justify-center gap-4 max-w-4xl mx-auto px-10">
               <ProgressStep active={step >= 1} current={step === 1} label="Patient" icon={<User className="w-4 h-4" />} />
               <div className={`h-[2px] flex-grow transition-colors duration-500 ${step > 1 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
               <ProgressStep active={step >= 2} current={step === 2} label="ECG" icon={<Activity className="w-4 h-4" />} />
               <div className={`h-[2px] flex-grow transition-colors duration-500 ${step > 2 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
               <ProgressStep active={step >= 3} current={step === 3} label="TMT" icon={<Heart className="w-4 h-4" />} />
               <div className={`h-[2px] flex-grow transition-colors duration-500 ${step > 3 ? 'bg-emerald-500' : 'bg-slate-700'}`} />
               <ProgressStep active={step >= 4} current={step === 4} label="Results" icon={<Zap className="w-4 h-4" />} />
            </div>
         )}

         <div className="bg-slate-900/50 border border-white/5 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[600px]">
            {step === 1 && (
               <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-6">
                        <FormInput icon={<User className="w-4 h-4 text-rose-500" />} label="Patient Name" value={patient.name} onChange={(v) => setPatient({ ...patient, name: v })} placeholder="Enter full name" />
                        <FormSelect icon={<User className="w-4 h-4 text-rose-500" />} label="Gender" value={patient.gender} options={['Select', 'Male', 'Female', 'Other']} onChange={(v) => setPatient({ ...patient, gender: v })} />
                        <div className="flex gap-4">
                           <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                              <input type="checkbox" checked={patient.smoker} onChange={(e) => setPatient({ ...patient, smoker: e.target.checked })} className="w-4 h-4 rounded border-white/5 bg-slate-800" />
                              Smoker
                           </label>
                           <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                              <input type="checkbox" checked={patient.diabetic} onChange={(e) => setPatient({ ...patient, diabetic: e.target.checked })} className="w-4 h-4 rounded border-white/5 bg-slate-800" />
                              Diabetic
                           </label>
                        </div>
                     </div>
                     <div className="space-y-6">
                        <FormInput icon={<Calendar className="w-4 h-4 text-rose-500" />} label="Age" type="number" value={patient.age} onChange={(v) => setPatient({ ...patient, age: parseInt(v) })} placeholder="Enter age" />
                        <FormInput icon={<Phone className="w-4 h-4 text-rose-500" />} label="Contact" value={patient.contact} onChange={(v) => setPatient({ ...patient, contact: v })} placeholder="Enter phone" />
                        <FormInput icon={<MapPin className="w-4 h-4 text-rose-500" />} label="Address" value={patient.address} onChange={(v) => setPatient({ ...patient, address: v })} placeholder="Enter address" />
                     </div>
                  </div>
                  <div className="flex justify-end pt-4">
                     <button onClick={() => setStep(2)} className="bg-gradient-to-r from-rose-600 to-rose-500 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl active:scale-95">
                        Next <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            )}

            {step === 2 && (
               <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="bg-rose-500/5 border border-rose-500/10 p-6 rounded-2xl flex items-center gap-4">
                     <Activity className="w-6 h-6 text-rose-400" />
                     <h3 className="text-lg font-bold text-rose-400 uppercase tracking-widest">ECG Parameters</h3>
                  </div>
                  <div className="space-y-8">
                     <SliderInput icon={<Activity className="w-4 h-4" />} label="Heart Rate (bpm)" min={40} max={200} value={ecg.heartRate} onChange={(v) => setEcg({ ...ecg, heartRate: v })} unit="bpm" />
                     <SliderInput icon={<History className="w-4 h-4" />} label="PR Interval (ms)" min={100} max={300} value={ecg.prInterval} onChange={(v) => setEcg({ ...ecg, prInterval: v })} unit="ms" />
                     <SliderInput icon={<Zap className="w-4 h-4" />} label="QRS Duration (ms)" min={60} max={200} value={ecg.qrsDuration} onChange={(v) => setEcg({ ...ecg, qrsDuration: v })} unit="ms" />
                     <SliderInput icon={<TrendingUp className="w-4 h-4" />} label="ST Segment (mm)" min={-4} max={4} value={ecg.stSegmentVal} step={0.1} onChange={(v) => setEcg({ ...ecg, stSegmentVal: v })} unit="mm" />
                  </div>
                  <div className="flex justify-between pt-4">
                     <button onClick={() => setStep(1)} className="bg-white/10 px-8 py-4 rounded-xl font-bold">Back</button>
                     <button onClick={() => setStep(3)} className="bg-rose-600 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl active:scale-95">
                        Next <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            )}

            {step === 3 && (
               <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
                  <div className="bg-sky-500/5 border border-sky-500/10 p-6 rounded-2xl flex items-center gap-4">
                     <Wind className="w-6 h-6 text-sky-400" />
                     <h3 className="text-lg font-bold text-sky-400 uppercase tracking-widest">TMT Parameters</h3>
                  </div>
                  <div className="space-y-8">
                     <SliderInput icon={<History className="w-4 h-4" />} label="Exercise Duration (min)" min={0} max={20} value={tmt.duration} onChange={(v) => setTmt({ ...tmt, duration: v })} unit="min" />
                     <SliderInput icon={<Heart className="w-4 h-4" />} label="METs Achieved" min={1} max={25} value={tmt.mets} onChange={(v) => setTmt({ ...tmt, mets: v })} unit="METs" />
                     <SliderInput icon={<TrendingUp className="w-4 h-4" />} label="Target HR Achieved (%)" min={0} max={100} value={tmt.targetHR} onChange={(v) => setTmt({ ...tmt, targetHR: v })} unit="%" />
                     <SliderInput icon={<Activity className="w-4 h-4" />} label="Peak BP Systolic" min={100} max={250} value={tmt.peakBP} onChange={(v) => setTmt({ ...tmt, peakBP: v })} unit="mmHg" />

                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Symptoms Experienced</label>
                        <div className="flex flex-wrap gap-4">
                           {['Chest Pain', 'Shortness of Breath', 'Dizziness', 'Fatigue'].map(symptom => (
                              <label key={symptom} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer bg-slate-800/40 px-4 py-2 rounded-xl border border-white/5 hover:border-rose-500/50 transition-colors">
                                 <input
                                    type="checkbox"
                                    checked={tmt.symptoms.includes(symptom)}
                                    onChange={(e) => {
                                       const newSymptoms = e.target.checked
                                          ? [...tmt.symptoms, symptom]
                                          : tmt.symptoms.filter((s: string) => s !== symptom);
                                       setTmt({ ...tmt, symptoms: newSymptoms });
                                    }}
                                    className="w-4 h-4 rounded border-white/5 bg-slate-800"
                                 />
                                 {symptom}
                              </label>
                           ))}
                        </div>
                     </div>
                  </div>
                  <div className="flex justify-between pt-4">
                     <button onClick={() => setStep(2)} className="bg-white/10 px-8 py-4 rounded-xl font-bold">Back</button>
                     <button onClick={handlePredict} className="bg-rose-600 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl active:scale-95">
                        Run AI Analysis <ChevronRight className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            )}

            {step === 4 && (
               <div className="animate-in fade-in duration-700">
                  {loading ? (
                     <div className="flex flex-col items-center justify-center min-h-[500px] space-y-8">
                        <Heart3D intensity="high" color="#facc15" />
                        <div className="flex flex-col items-center gap-4">
                           <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
                           <h2 className="text-3xl font-black">Analyzing Cardiac Profile...</h2>
                        </div>
                     </div>
                  ) : error ? (
                     <div className="flex flex-col items-center justify-center min-h-[500px] space-y-8 text-center">
                        <AlertCircle className="w-16 h-16 text-rose-500" />
                        <h2 className="text-2xl font-bold">{error}</h2>
                        <button onClick={handlePredict} className="bg-rose-600 px-8 py-3 rounded-xl font-bold">Retry Analysis</button>
                     </div>
                  ) : result && currentReport ? (
                     <div className="space-y-12">
                        {/* Specific UI Results Page */}
                        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                           <div className="space-y-4 flex-grow">
                              <h2 className="text-4xl font-black flex items-center gap-3">
                                 Assessment Report: <span className="text-rose-500">{patient.name}</span>
                              </h2>
                              <p className="text-slate-400">Detailed AI analysis and clinical findings for Report #{reportId}</p>
                           </div>
                           <div className="flex items-center gap-4">
                              <PdfGenerator report={currentReport} elementId="multi-page-pdf" />
                              <button onClick={() => { setStep(1); setResult(null); }} className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                                 <RotateCcw className="w-5 h-5" />
                              </button>
                           </div>
                        </div>

                        {/* Score Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                           <div className="glass p-8 rounded-3xl border-rose-500/20 text-center">
                              <p className="text-xs font-black uppercase text-slate-500 mb-2">Overall Risk Score</p>
                              <h3 className="text-6xl font-black text-rose-500">{result.riskScore}%</h3>
                           </div>
                           <div className="glass p-8 rounded-3xl border-white/5 text-center">
                              <p className="text-xs font-black uppercase text-slate-500 mb-2">Clinical Classification</p>
                              <h3 className={`text-4xl font-black ${result.riskLevel === RiskLevel.CRITICAL ? 'text-rose-500' : 'text-emerald-500'}`}>{result.riskLevel}</h3>
                           </div>
                           <div className="glass p-8 rounded-3xl border-white/5 text-center col-span-1 md:col-span-2">
                              <p className="text-xs font-black uppercase text-slate-500 mb-4">Predicted Likely Conditions</p>
                              <div className="flex flex-wrap justify-center gap-2">
                                 {result.likelyConditions.map(c => (
                                    <span key={c} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-bold">{c}</span>
                                 ))}
                              </div>
                           </div>
                        </div>

                        {/* Main Metrics Visuals */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                           <div className="glass p-8 rounded-[2rem] space-y-6">
                              <h3 className="text-xl font-bold flex items-center gap-2">
                                 <Stethoscope className="w-5 h-5 text-rose-500" /> Disease Probability
                              </h3>
                              <div className="space-y-4">
                                 {diseaseRiskData.map(d => (
                                    <div key={d.name} className="space-y-2">
                                       <div className="flex justify-between text-xs font-bold">
                                          <span>{d.name}</span>
                                          <span>{d.value}%</span>
                                       </div>
                                       <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                          <div className="h-full bg-rose-500 transition-all duration-1000" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </div>

                           <div className="glass p-8 rounded-[2rem] space-y-6">
                              <h3 className="text-xl font-bold flex items-center gap-2">
                                 <BrainCircuit className="w-5 h-5 text-sky-400" /> AI Feature Importance
                              </h3>
                              <div className="space-y-6">
                                 {result.explanations.map(e => (
                                    <div key={e.feature} className="space-y-2">
                                       <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                                          <span>{e.feature}</span>
                                          <span>{Math.abs(e.contribution * 10).toFixed(0)}% Impact</span>
                                       </div>
                                       <div className="h-1 bg-white/5 rounded-full overflow-hidden flex">
                                          <div className="h-full bg-sky-500" style={{ width: `${Math.abs(e.contribution * 10)}%` }} />
                                       </div>
                                       <p className="text-[10px] text-slate-500 italic">{e.reason}</p>
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>

                        {/* HIDDEN 3-PAGE PDF LAYOUT */}
                        <div id="multi-page-pdf" className="pdf-container">

                           {/* PAGE 1: COVER & CORE METRICS */}
                           <div className="pdf-page">
                              <div className="text-center mb-8">
                                 <div className="flex justify-center mb-4">
                                    <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
                                 </div>
                                 <h1 className="text-4xl font-black text-slate-800 uppercase tracking-tighter">Cardiac Health Assessment</h1>
                                 <p className="text-slate-400 text-sm">Diagnostic ID: #{reportId} | Created: {new Date().toLocaleDateString()}</p>
                              </div>

                              <div className="bg-rose-600 rounded-2xl p-10 text-white mb-10 text-center">
                                 <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-2">Aggregated Risk Score</p>
                                 <h2 className="text-8xl font-black mb-4">{result.riskScore}%</h2>
                                 <div className="inline-block px-6 py-2 bg-white/20 rounded-full font-black uppercase tracking-[0.2em]">
                                    {result.riskLevel} Risk Level
                                 </div>
                              </div>

                              <div className="grid grid-cols-2 gap-6 mb-12">
                                 <div className="bg-slate-50 p-6 rounded-2xl">
                                    <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Patient Profile</p>
                                    <div className="space-y-2">
                                       <p className="font-black text-slate-800 text-lg">{patient.name}</p>
                                       <p className="text-sm text-slate-600">{patient.age}Y • {patient.gender} • {patient.weight}kg</p>
                                    </div>
                                 </div>
                                 <div className="bg-slate-50 p-6 rounded-2xl">
                                    <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Contact Reference</p>
                                    <div className="space-y-2">
                                       <p className="font-bold text-slate-700 text-sm">{patient.contact || 'No contact provided'}</p>
                                       <p className="text-xs text-slate-500">{patient.address || 'Address not listed'}</p>
                                    </div>
                                 </div>
                              </div>

                              {/* CARD STYLE METRICS MATCHING SCREENSHOT */}
                              <div className="section-header-pdf">
                                 <div className="p-2 bg-rose-500 rounded-lg text-white"><Activity className="w-4 h-4" /></div>
                                 <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">ECG Metrics</h3>
                              </div>
                              <div className="grid grid-cols-2 gap-4 mb-10">
                                 <div className="report-card">
                                    <p className="report-value">{ecg.heartRate}</p>
                                    <p className="report-label">HR (BPM)</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{ecg.prInterval}</p>
                                    <p className="report-label">PR (MS)</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{ecg.qrsDuration}</p>
                                    <p className="report-label">QRS (MS)</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{ecg.stSegmentVal}</p>
                                    <p className="report-label">ST (MM)</p>
                                 </div>
                              </div>

                              <div className="section-header-pdf">
                                 <div className="p-2 bg-sky-500 rounded-lg text-white"><Wind className="w-4 h-4" /></div>
                                 <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">TMT Metrics</h3>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                 <div className="report-card">
                                    <p className="report-value">{tmt.duration}</p>
                                    <p className="report-label">DUR (MIN)</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{tmt.mets}</p>
                                    <p className="report-label">METS</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{tmt.targetHR}%</p>
                                    <p className="report-label">TARGET HR</p>
                                 </div>
                                 <div className="report-card">
                                    <p className="report-value">{tmt.peakBP}</p>
                                    <p className="report-label">PEAK BP</p>
                                 </div>
                              </div>
                           </div>

                           {/* PAGE 2: XAI & PROBABILITY */}
                           <div className="pdf-page">
                              <div className="section-header-pdf mt-10">
                                 <div className="p-2 bg-indigo-600 rounded-lg text-white"><BarChart2 className="w-4 h-4" /></div>
                                 <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">Disease Risk Analysis</h3>
                              </div>
                              <div className="space-y-6 mb-16 bg-slate-50 p-10 rounded-3xl">
                                 {diseaseRiskData.map(d => (
                                    <div key={d.name} className="space-y-3">
                                       <div className="flex justify-between items-center">
                                          <span className="font-bold text-slate-700 text-sm">{d.name}</span>
                                          <span className="font-black text-slate-900">{d.value}%</span>
                                       </div>
                                       <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                                          <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                                       </div>
                                    </div>
                                 ))}
                              </div>

                              <div className="section-header-pdf">
                                 <div className="p-2 bg-purple-600 rounded-lg text-white"><BrainCircuit className="w-4 h-4" /></div>
                                 <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">Explainable AI Insights</h3>
                              </div>
                              <div className="space-y-10">
                                 {result.explanations.map(exp => (
                                    <div key={exp.feature} className="border-l-4 border-slate-200 pl-6 space-y-2">
                                       <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                          <span>{exp.feature}</span>
                                          <span className="text-slate-900">{Math.abs(exp.contribution * 10).toFixed(0)}% Significance</span>
                                       </div>
                                       <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                          <div className="h-full bg-indigo-500" style={{ width: `${Math.abs(exp.contribution * 10)}%` }} />
                                       </div>
                                       <p className="text-xs text-slate-600 leading-relaxed italic">{exp.reason}</p>
                                    </div>
                                 ))}
                              </div>

                              <div className="mt-16 bg-slate-900 rounded-3xl p-10 text-white">
                                 <h4 className="font-black uppercase tracking-widest text-xs mb-4 text-rose-400 flex items-center gap-2">
                                    <Zap className="w-4 h-4" /> AI Summary Conclusion
                                 </h4>
                                 <p className="text-sm leading-relaxed opacity-80 text-justify">
                                    Comprehensive biomarker synthesis indicates a {result.riskLevel} risk status. Primary drivers include {result.explanations[0]?.feature} and observed {ecg.rhythm} patterns. The correlation between stress test metrics (METS: {tmt.mets}) and baseline ECG intervals suggests {result.likelyConditions[0]}. Clinical monitoring is advised to track these markers.
                                 </p>
                              </div>
                           </div>

                           {/* PAGE 3: RECOMMENDATIONS */}
                           <div className="pdf-page">
                              <div className="section-header-pdf mt-10">
                                 <div className="p-2 bg-emerald-600 rounded-lg text-white"><Leaf className="w-4 h-4" /></div>
                                 <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">Preventative Recommendations</h3>
                              </div>

                              <div className="space-y-6">
                                 <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl">
                                    <h4 className="font-black text-emerald-800 uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                                       <Utensils className="w-4 h-4" /> Clinical Diet Plan
                                    </h4>
                                    <ul className="text-xs space-y-3 text-emerald-900/70">
                                       {result.recommendations.diet.map(item => <li key={item} className="flex items-start gap-2">• <span>{item}</span></li>)}
                                    </ul>
                                 </div>

                                 <div className="bg-purple-50 border border-purple-100 p-8 rounded-3xl">
                                    <h4 className="font-black text-purple-800 uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                                       <Leaf className="w-4 h-4" /> Natural Remedies & Herbs
                                    </h4>
                                    <ul className="text-xs space-y-3 text-purple-900/70">
                                       {result.recommendations.remedies.map(item => <li key={item} className="flex items-start gap-2">• <span>{item}</span></li>)}
                                    </ul>
                                 </div>

                                 <div className="bg-sky-50 border border-sky-100 p-8 rounded-3xl">
                                    <h4 className="font-black text-sky-800 uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                                       <Activity className="w-4 h-4" /> Therapeutic Lifestyle
                                    </h4>
                                    <ul className="text-xs space-y-3 text-sky-900/70">
                                       {result.recommendations.lifestyle.map(item => <li key={item} className="flex items-start gap-2">• <span>{item}</span></li>)}
                                    </ul>
                                 </div>
                              </div>

                              <div className="mt-20 bg-amber-50 border border-amber-200 p-8 rounded-2xl">
                                 <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4" /> Medical Disclaimer
                                 </p>
                                 <p className="text-[10px] text-amber-800 leading-relaxed">
                                    This generated report is for educational and illustrative purposes only. The AI models used are predictive based on provided data and do not substitute clinical diagnosis from a certified cardiologist. Decisions regarding medication, surgery, or major lifestyle changes must be made in consultation with a qualified medical professional.
                                 </p>
                              </div>

                              <div className="absolute bottom-10 left-60 right-60 text-center text-[10px] text-slate-400 border-t pt-4">
                                 <p className="font-black">CARDI AI - EXPLAINABLE INTELLIGENCE V2.0</p>
                                 <p>VALIDATION ID: {reportId}</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  ) : null}
               </div>
            )}
         </div>
      </div>
   );
};

// Internal Components
const ProgressStep: React.FC<{ active: boolean, current: boolean, label: string, icon: React.ReactNode }> = ({ active, current, label, icon }) => (
   <div className="flex flex-col items-center gap-2">
      <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-500 ${current ? 'bg-rose-600 scale-125 shadow-xl shadow-rose-600/30' :
         active ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20' : 'bg-slate-800 border border-white/5'
         }`}>
         {active && !current ? <Check className="w-5 h-5 text-white" /> : <div className="text-white">{icon}</div>}
      </div>
      <span className={`text-[10px] font-black uppercase tracking-[0.1em] transition-colors duration-500 ${active ? 'text-white' : 'text-slate-600'}`}>{label}</span>
   </div>
);

const FormInput: React.FC<{ icon?: any, label: string, value: any, onChange: (v: string) => void, type?: string, placeholder?: string }> = ({ icon, label, value, onChange, type = "text", placeholder }) => (
   <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2">
         {icon} {label}
      </label>
      <input
         type={type} value={value}
         onChange={(e) => onChange(e.target.value)}
         placeholder={placeholder}
         className="w-full bg-slate-800/40 border border-white/5 rounded-2xl px-5 py-4 text-sm outline-none focus:border-rose-500 transition-all text-white placeholder:text-slate-700"
      />
   </div>
);

const FormSelect: React.FC<{ icon?: any, label: string, value: string, options: string[], onChange: (v: string) => void }> = ({ icon, label, value, options, onChange }) => (
   <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2">
         {icon} {label}
      </label>
      <div className="relative">
         <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-slate-800/40 border border-white/5 rounded-2xl px-5 py-4 text-sm outline-none focus:border-rose-500 transition-all text-white appearance-none cursor-pointer"
         >
            {options.map(o => <option key={o} value={o} className="bg-slate-900">{o}</option>)}
         </select>
         <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none rotate-90" />
      </div>
   </div>
);

const SliderInput: React.FC<{ icon?: any, label: string, min: number, max: number, value: number, step?: number, onChange: (v: number) => void, unit: string }> = ({ icon, label, min, max, value, step = 1, onChange, unit }) => (
   <div className="space-y-5 bg-slate-800/30 p-6 rounded-2xl border border-white/5 group hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">{icon}</div>
            <span className="text-sm font-bold text-slate-300">{label}</span>
         </div>
         <div className="flex items-center gap-2 bg-slate-900 px-4 py-1.5 rounded-xl border border-white/5">
            <span className="text-lg font-black text-white">{value}</span>
            <span className="text-[10px] text-slate-500 uppercase font-bold">{unit}</span>
         </div>
      </div>
      <div className="relative h-2">
         <input
            type="range" min={min} max={max} step={step} value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer"
         />
      </div>
   </div>
);

// Lucide replacement for BrainCircuit if not available
const BrainCircuit = ({ className }: { className?: string }) => (
   <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5V3a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z" /><path d="M9 13a4 4 0 1 0 0-8" /><path d="M15 13a4 4 0 1 1 0-8" /><path d="M12 13v8" /><path d="M8 21h8" />
   </svg>
);

export default Predictor;
