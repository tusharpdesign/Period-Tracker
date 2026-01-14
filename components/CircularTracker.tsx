
import React from 'react';
import { getCycleDay, getCyclePhase } from '../utils/cycleUtils';

interface Props {
  lastStart: string;
  cycleLength: number;
}

export const CircularTracker: React.FC<Props> = ({ lastStart, cycleLength }) => {
  const day = getCycleDay(lastStart, cycleLength);
  const phase = getCyclePhase(day, cycleLength);
  const percentage = (day / cycleLength) * 100;
  
  const radius = 120;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-56 h-56 md:w-64 md:h-64 mx-auto scale-110">
      <svg height="100%" width="100%" viewBox={`0 0 ${radius * 2} ${radius * 2}`} className="transform -rotate-90 drop-shadow-md overflow-visible">
        <circle
          stroke="#f8fafc"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#FF4F6D"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 1s ease-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
        <span className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.2em] mb-1">Cycle Day</span>
        <div className="flex items-baseline gap-0.5">
          <span className="text-5xl md:text-6xl font-black text-slate-800 tracking-tighter">{day}</span>
        </div>
        <div className="mt-3 bg-rose-50 text-rose-500 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border border-rose-100">
          {phase}
        </div>
      </div>

      <div 
        className="absolute w-6 h-6 bg-white rounded-full shadow-lg border-4 border-rose-500 transition-all duration-1000"
        style={{
          transform: `rotate(${percentage * 3.6}deg) translateY(-${normalizedRadius * (100/120)}px)`
        }}
      ></div>
    </div>
  );
};
