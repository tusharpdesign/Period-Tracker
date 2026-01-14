
import React, { useState } from 'react';
import { Mood, Symptom, Flow, DayLog } from '../types';
import { X, Droplets, Thermometer, Waves, Scale, Check, Smile, AlertCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (log: DayLog) => void;
  selectedDate: string;
  initialLog?: DayLog;
}

export const LogModal: React.FC<Props> = ({ isOpen, onClose, onSave, selectedDate, initialLog }) => {
  const [flow, setFlow] = useState<Flow | undefined>(initialLog?.flow);
  const [selectedMoods, setSelectedMoods] = useState<Mood[]>(initialLog?.moods || []);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>(initialLog?.symptoms || []);
  const [weight, setWeight] = useState(initialLog?.weight || 60.0);
  const [temp, setTemp] = useState(initialLog?.temperature || 36.8);
  const [water, setWater] = useState(initialLog?.waterIntake || 1200);
  const [notes, setNotes] = useState(initialLog?.notes || '');

  if (!isOpen) return null;

  const toggleItem = <T,>(list: T[], item: T, setter: (val: T[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const handleSave = () => {
    onSave({
      date: selectedDate,
      flow,
      moods: selectedMoods,
      symptoms: selectedSymptoms,
      medicines: [],
      weight,
      temperature: temp,
      waterIntake: water,
      notes,
      isPeriod: !!flow
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl max-h-[90vh] glass-card rounded-[32px] flex flex-col bg-white overflow-hidden shadow-2xl border-white relative">
        
        {/* Modal Header */}
        <header className="px-8 py-6 flex items-center justify-between border-b border-slate-50 sticky top-0 bg-white/90 backdrop-blur-xl z-20">
          <button onClick={onClose} className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all duration-300 hover:bg-rose-50"><X size={20} /></button>
          <div className="text-center">
            <h3 className="text-lg font-black text-slate-900 tracking-tight uppercase">Daily Health Log</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-0.5">{selectedDate}</p>
          </div>
          <button onClick={handleSave} className="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-rose-100 hover:scale-105 active:scale-95 transition-all"><Check size={20} strokeWidth={3} /></button>
        </header>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto px-8 py-10 space-y-12 no-scrollbar">
          
          {/* Period Section */}
          <section className="space-y-6">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-rose-500/10 rounded-lg flex items-center justify-center text-rose-500"><Droplets size={16} fill="currentColor" /></div>
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Flow Intensity</h4>
             </div>
             <div className="grid grid-cols-4 gap-4">
                {Object.values(Flow).map(f => (
                  <button 
                    key={f} 
                    onClick={() => setFlow(f)} 
                    className={`py-6 rounded-2xl flex flex-col items-center gap-3 transition-all duration-300 border-2 ${flow === f ? 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-100' : 'bg-slate-50 text-slate-400 border-transparent hover:border-rose-100'}`}
                  >
                    <Droplets size={24} fill={flow === f ? 'white' : 'transparent'} strokeWidth={2} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{f}</span>
                  </button>
                ))}
             </div>
          </section>

          {/* Emotional Pulse Section */}
          <section className="space-y-6">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-500"><Smile size={16} /></div>
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Moods</h4>
             </div>
             <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {Object.values(Mood).slice(0, 12).map(m => (
                  <button 
                    key={m} 
                    onClick={() => toggleItem(selectedMoods, m, setSelectedMoods)} 
                    className={`py-3 px-2 rounded-xl text-[10px] font-bold transition-all border-2 ${selectedMoods.includes(m) ? 'bg-indigo-500 text-white border-indigo-500 shadow-md' : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-100'}`}
                  >
                    {m}
                  </button>
                ))}
             </div>
          </section>

          {/* Vitals Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { icon: Scale, label: 'Weight', val: weight, set: setWeight, unit: 'kg', color: 'text-rose-500' },
               { icon: Thermometer, label: 'Temp', val: temp, set: setTemp, unit: '°C', color: 'text-amber-500' },
               { icon: Waves, label: 'Water', val: water, set: setWater, unit: 'ml', color: 'text-indigo-500' }
             ].map((item, idx) => (
               <div key={idx} className="p-6 bg-slate-50 rounded-2xl flex flex-col gap-3 border border-transparent hover:border-slate-100 transition-all">
                  <div className="flex items-center gap-2 text-slate-400">
                    <item.icon size={14} />
                    <span className="text-[9px] font-black uppercase tracking-[0.15em]">{item.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <input 
                      type="number" 
                      value={item.val} 
                      onChange={(e) => item.set(parseFloat(e.target.value))}
                      className="bg-transparent text-2xl font-black text-slate-900 focus:outline-none w-full tracking-tighter"
                    />
                    <span className={`text-[10px] font-black ${item.color} uppercase`}>{item.unit}</span>
                  </div>
               </div>
             ))}
          </section>

          {/* Reflection Section */}
          <section className="space-y-6">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white"><Check size={14} /></div>
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quick Notes</h4>
             </div>
             <textarea 
               value={notes} 
               onChange={(e) => setNotes(e.target.value)} 
               placeholder="Briefly capture your feelings..."
               className="w-full h-32 p-6 bg-slate-50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-rose-500/5 font-medium text-sm text-slate-700 placeholder:text-slate-300 resize-none transition-all"
             />
          </section>
        </div>

        {/* Action Button */}
        <div className="p-8 bg-white/60 backdrop-blur-xl border-t border-slate-50">
          <button onClick={handleSave} className="w-full py-4 bg-rose-500 text-white rounded-2xl font-black text-xs tracking-[0.3em] shadow-xl shadow-rose-100 neo-button uppercase">Confirm Sync</button>
        </div>
      </div>
    </div>
  );
};
