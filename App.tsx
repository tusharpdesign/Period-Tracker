
import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Home, 
  Activity, 
  BookOpen, 
  Settings, 
  Plus, 
  ChevronRight,
  Droplets,
  Thermometer,
  Waves,
  LayoutGrid,
  Bell,
  Search,
  User,
  Heart,
  LogOut,
  CreditCard,
  ShieldCheck,
  HelpCircle,
  Share2,
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  Star,
  Info,
  Smartphone,
  Globe,
  Scale
} from 'lucide-react';
import { 
  format, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameDay, 
  addMonths, 
  differenceInDays,
} from 'date-fns';
import { 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';

import { 
  ViewState, 
  UserSettings, 
  DayLog, 
} from './types';
import { CircularTracker } from './components/CircularTracker';
import { LogModal } from './components/LogModal';
import { 
  predictNextPeriod, 
  isDateInPeriod, 
  isDateInOvulation, 
} from './utils/cycleUtils';
import { getHealthInsight, getArticleList } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [accountSubView, setAccountSubView] = useState<string | null>(null);
  const [logs, setLogs] = useState<DayLog[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    name: 'Isabella',
    birthday: '1995-12-25',
    weight: 60,
    height: 165,
    averageCycleLength: 28,
    averagePeriodLength: 4,
    lastPeriodStart: format(new Date(), 'yyyy-MM-dd'),
    onboarded: true,
    isPregnancyMode: false
  });
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [selectedDateForLog, setSelectedDateForLog] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date());
  const [healthInsight, setHealthInsight] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedLogs = localStorage.getItem('vidai_logs');
    const savedSettings = localStorage.getItem('vidai_settings');
    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    localStorage.setItem('vidai_logs', JSON.stringify(logs));
    localStorage.setItem('vidai_settings', JSON.stringify(settings));
  }, [logs, settings]);

  useEffect(() => {
    const loadAI = async () => {
      setLoading(true);
      const [insight, articleList] = await Promise.all([
        getHealthInsight(settings, logs),
        getArticleList()
      ]);
      setHealthInsight(insight);
      setArticles(articleList);
      setLoading(false);
    };
    loadAI();
  }, [settings, logs]);

  const handleSaveLog = (newLog: DayLog) => {
    setLogs(prev => {
      const filtered = prev.filter(l => l.date !== newLog.date);
      return [...filtered, newLog].sort((a, b) => a.date.localeCompare(b.date));
    });
  };

  const NavItem = ({ icon: Icon, target, label, active }: { icon: any, target: ViewState, label: string, active: boolean }) => (
    <button 
      onClick={() => {
        setView(target);
        setAccountSubView(null);
      }}
      className={`group flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 w-full ${active ? 'active-tab-glow text-white' : 'text-slate-400 hover:text-rose-500 hover:bg-slate-50'}`}
    >
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
      <span className={`text-sm font-semibold hidden xl:block`}>{label}</span>
    </button>
  );

  const renderDashboard = () => (
    <div className="space-y-12 view-transition max-w-6xl mx-auto">
      <header className="flex items-center justify-between px-4 md:px-0">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Today's Pulse</h1>
          <p className="text-slate-500 font-medium text-base mt-1">{settings.name}, your body is in the follicular stage.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3.5 glass-card rounded-2xl text-slate-400 hover:text-rose-500 transition-all"><Bell size={20} /></button>
          <button onClick={() => setView('account')} className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white shadow-md ring-2 ring-rose-50">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-8 p-10 md:p-14 glass-card rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-12 border-none shadow-xl shadow-rose-100/20 bg-gradient-to-br from-white to-rose-50/20">
          <CircularTracker lastStart={settings.lastPeriodStart} cycleLength={settings.averageCycleLength} />
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-8">
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold text-slate-900">4th <span className="text-sm text-slate-400 font-bold uppercase tracking-[0.2em]">Cycle Day</span></h2>
              <p className="text-slate-500 font-medium text-base max-w-sm">Estrogen levels are rising. You may feel more energetic and social today. Focus on light activity.</p>
            </div>
            <div className="flex items-center gap-3">
               <button 
                onClick={() => setIsLogModalOpen(true)}
                className="neo-button px-8 py-3.5 bg-rose-500 text-white rounded-2xl font-bold text-[11px] tracking-widest flex items-center gap-2 shadow-lg shadow-rose-200"
               >
                 <Plus size={16} strokeWidth={3} /> LOG SYMPTOMS
               </button>
               <button onClick={() => setView('calendar')} className="neo-button px-8 py-3.5 glass-card text-slate-700 rounded-2xl font-bold text-[11px] tracking-widest border-slate-100">
                 VIEW CALENDAR
               </button>
            </div>
          </div>
        </section>

        <section className="lg:col-span-4 glass-card rounded-[32px] p-10 flex flex-col justify-between space-y-8 bg-gradient-to-br from-indigo-50/50 to-white">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-indigo-500 text-white rounded-xl w-fit shadow-md">
               <Star size={14} fill="white" />
               <span className="text-[10px] font-bold uppercase tracking-widest">VIDAI AI INSIGHT</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 leading-tight italic">
              "{loading ? "Calibrating..." : healthInsight?.tip || "Hydration and balanced protein are key today."}"
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              {healthInsight?.explanation || "Your hormones are stabilizing. This is a great time to focus on complex projects or creative brainstorming."}
            </p>
          </div>
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between group cursor-pointer" onClick={() => setView('articles')}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white text-rose-500 rounded-2xl flex items-center justify-center shadow-sm"><BookOpen size={20} /></div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-rose-500 transition-colors tracking-tight">Today's Guide</span>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Body Weight', value: '60.4 kg', detail: 'Stable', icon: Activity, color: 'text-rose-500', bg: 'bg-rose-50' },
          { label: 'Water Intake', value: '1.4 L', detail: '70% of goal', icon: Waves, color: 'text-indigo-500', bg: 'bg-indigo-50' },
          { label: 'Temperature', value: '36.8 °C', detail: 'Cycle baseline', icon: Thermometer, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Mood Today', value: 'Balanced', detail: 'Consistent', icon: Heart, color: 'text-emerald-500', bg: 'bg-emerald-50' }
        ].map((item, idx) => (
          <div key={idx} className="glass-card p-8 rounded-[24px] flex flex-col gap-4 hover:shadow-xl transition-all cursor-pointer group" onClick={() => setView('tracker')}>
            <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform`}>
              <item.icon size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
              <h4 className="text-xl font-bold text-slate-900 tracking-tight">{item.value}</h4>
              <p className="text-xs text-slate-400 font-medium mt-1">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCalendar = () => {
    const startOfCurrentMonth = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1);
    const days = eachDayOfInterval({
      start: startOfCurrentMonth,
      end: endOfMonth(currentCalendarDate)
    });

    return (
      <div className="view-transition max-w-5xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4 md:px-0">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">{format(currentCalendarDate, 'MMMM yyyy')}</h2>
            <p className="text-slate-500 font-medium text-base mt-1">Forecast your upcoming cycles with VIDAI AI.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setCurrentCalendarDate(addMonths(currentCalendarDate, -1))} className="w-14 h-14 glass-card rounded-2xl text-slate-400 hover:text-rose-500 transition-all flex items-center justify-center shadow-sm">&larr;</button>
            <button onClick={() => setCurrentCalendarDate(addMonths(currentCalendarDate, 1))} className="w-14 h-14 glass-card rounded-2xl text-slate-400 hover:text-rose-500 transition-all flex items-center justify-center shadow-sm">&rarr;</button>
          </div>
        </header>

        <div className="glass-card rounded-[40px] p-10 md:p-14 shadow-2xl shadow-slate-200/40">
          <div className="grid grid-cols-7 gap-4 text-center font-bold text-slate-300 text-[11px] md:text-sm uppercase tracking-[0.25em] mb-12">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-y-6 md:gap-y-10">
            {Array(startOfCurrentMonth.getDay()).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
            {days.map(day => {
              const isPeriodDay = isDateInPeriod(day, settings.lastPeriodStart, settings.averageCycleLength, settings.averagePeriodLength);
              const isOvDay = isDateInOvulation(day, settings.lastPeriodStart, settings.averageCycleLength);
              const isToday = isSameDay(day, new Date());
              const hasLog = logs.some(l => l.date === format(day, 'yyyy-MM-dd'));

              return (
                <div 
                  key={day.toISOString()}
                  onClick={() => {
                    setSelectedDateForLog(format(day, 'yyyy-MM-dd'));
                    setIsLogModalOpen(true);
                  }}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <div className={`
                    w-12 h-12 md:w-16 md:h-16 rounded-[18px] flex items-center justify-center text-sm md:text-lg font-bold relative transition-all duration-300
                    ${isPeriodDay ? 'bg-rose-500 text-white shadow-xl shadow-rose-200 scale-105' : 'hover:bg-slate-50'}
                    ${!isPeriodDay && isOvDay ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-200' : ''}
                    ${isToday && !isPeriodDay && !isOvDay ? 'ring-4 ring-slate-900 ring-offset-2' : ''}
                  `}>
                    {format(day, 'd')}
                    {hasLog && !isPeriodDay && !isOvDay && <div className="absolute -bottom-2 w-2 h-2 bg-rose-400 rounded-full" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend Section */}
          <div className="flex flex-wrap gap-6 justify-center mt-12 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-rose-500 rounded-full shadow-sm shadow-rose-100"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Period</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-sm shadow-indigo-100"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ovulation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 ring-2 ring-slate-900 ring-offset-1 rounded-full"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logged</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTracker = () => {
    const chartData = [
      { day: 'Mon', weight: 60.1, water: 1400, steps: 4500 },
      { day: 'Tue', weight: 60.2, water: 1600, steps: 6200 },
      { day: 'Wed', weight: 60.5, water: 2200, steps: 8100 },
      { day: 'Thu', weight: 60.4, water: 1900, steps: 5900 },
      { day: 'Fri', weight: 60.3, water: 2500, steps: 7300 },
      { day: 'Sat', weight: 60.1, water: 1300, steps: 11000 },
      { day: 'Sun', weight: 60.4, water: 1800, steps: 9200 },
    ];

    return (
      <div className="view-transition max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4 md:px-0">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Health Trends</h2>
            <p className="text-slate-500 font-medium text-base mt-1">Comprehensive analytics across your lifestyle metrics.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <section className="glass-card p-10 md:p-14 rounded-[32px] flex flex-col gap-10 shadow-lg shadow-slate-100/50">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Weight Analysis</h3>
                <span className="text-[10px] font-bold text-rose-500 px-4 py-2 bg-rose-50 rounded-xl">WEEKLY TREND</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={15} />
                    <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', fontWeight: 'bold'}} />
                    <Area type="monotone" dataKey="weight" stroke="#FF4F6D" strokeWidth={5} fill="#FF4F6D10" dot={{r: 6, fill: '#FF4F6D', strokeWidth: 3, stroke: '#fff'}} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-50">
                <div className="text-center">
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">60.3</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Current KG</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-emerald-500 tracking-tighter">22.1</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">BMI INDEX</p>
                </div>
              </div>
           </section>

           <section className="glass-card p-10 md:p-14 rounded-[32px] flex flex-col gap-10 shadow-lg shadow-slate-100/50">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Movement (Steps)</h3>
                <span className="text-[10px] font-bold text-indigo-500 px-4 py-2 bg-indigo-50 rounded-xl">DAILY GOAL: 10K</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={15} />
                    <Tooltip cursor={{fill: 'rgba(99, 102, 241, 0.05)'}} contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)'}} />
                    <Bar dataKey="steps" fill="#6366f1" radius={[12, 12, 12, 12]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-4">
                 <div className="flex-1 p-6 bg-indigo-50/50 rounded-3xl text-center">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Weekly High</p>
                    <p className="text-2xl font-black text-indigo-600 tracking-tight">11,000</p>
                 </div>
                 <div className="flex-1 p-6 bg-emerald-50/50 rounded-3xl text-center">
                    <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Target</p>
                    <p className="text-2xl font-black text-emerald-600 tracking-tight">76%</p>
                 </div>
              </div>
           </section>
        </div>
      </div>
    );
  };

  const renderArticles = () => {
    const defaultArticles = [
      { id: 1, title: "Hormonal Balance & Morning Rhythms", category: "WELLNESS", readTime: "6 min", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400", description: "Learn how to optimize your productivity by aligning your morning habits with your cycle phases." },
      { id: 2, title: "Cycle Syncing: Nutrition for Every Phase", category: "NUTRITION", readTime: "8 min", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400", description: "Discover the specific nutrients your body craves during menstruation, ovulation, and everything in between." },
      { id: 3, title: "The Science of Luteal Phase Energy", category: "SCIENCE", readTime: "10 min", img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400", description: "A deep dive into why your body processes energy differently during the second half of your cycle." },
      { id: 4, title: "Hormones and Your Skin’s Glow", category: "BEAUTY", readTime: "5 min", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400", description: "Why your skin changes throughout the month and how to adapt your skincare routine for maximum results." },
      { id: 5, title: "Best Exercise Routines for Period Flow", category: "FITNESS", readTime: "7 min", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=400", description: "From gentle yoga to high-intensity training, find the right workout for every day of your period." },
      { id: 6, title: "Mental Clarity & the Follicular Window", category: "MINDSET", readTime: "4 min", img: "https://images.unsplash.com/photo-1499209974431-9dac3adaf471?auto=format&fit=crop&q=80&w=400", description: "Harness the natural boost in dopamine and estrogen for better focus and creative output." }
    ];

    return (
      <div className="view-transition max-w-6xl mx-auto space-y-12">
        <header className="px-4 md:px-0">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Resource Hub</h2>
          <p className="text-slate-500 font-medium text-base mt-1">Science-backed articles curated for your wellness.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(articles.length > 0 ? articles : defaultArticles).map((art: any, idx) => (
            <div key={idx} className="glass-card rounded-[28px] overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-300 border-none bg-white">
              <div className="h-64 overflow-hidden relative">
                <img src={art.img || `https://images.unsplash.com/photo-${1500000000000 + idx}?auto=format&fit=crop&q=80&w=500`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Cover" />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-bold text-rose-500 tracking-widest uppercase">{art.category || 'GUIDE'}</div>
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-rose-500 transition-colors leading-tight">{art.title}</h4>
                  <p className="text-sm text-slate-400 font-medium leading-relaxed">{art.description || 'Dive deep into the science of your cycle and discover actionable tips for a better you.'}</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase">{art.readTime || '5 min read'}</span>
                  <button className="text-rose-500 flex items-center gap-1.5 text-xs font-bold group/btn">
                    READ ARTICLE <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAccount = () => {
    if (accountSubView === 'personal') {
      return (
        <div className="view-transition max-w-2xl mx-auto space-y-10">
          <button onClick={() => setAccountSubView(null)} className="flex items-center gap-2 text-slate-400 hover:text-rose-500 font-bold text-sm transition-colors group">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Account
          </button>
          <header className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Personal Data</h2>
            <p className="text-slate-500 font-medium">Update your core profile and health metrics.</p>
          </header>
          <div className="space-y-6">
            {[
              { label: 'Display Name', value: settings.name, icon: User },
              { label: 'Date of Birth', value: settings.birthday, icon: CalendarIcon },
              { label: 'Height (cm)', value: `${settings.height}`, icon: Activity },
              { label: 'Current Weight (kg)', value: `${settings.weight}`, icon: Scale }
            ].map((field, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-300 border border-slate-50 group-hover:text-rose-500 transition-all"><field.icon size={18} /></div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{field.label}</p>
                    <p className="text-lg font-bold text-slate-800">{field.value}</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-rose-500" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (accountSubView === 'security') {
      return (
        <div className="view-transition max-w-2xl mx-auto space-y-10">
          <button onClick={() => setAccountSubView(null)} className="flex items-center gap-2 text-slate-400 hover:text-rose-500 font-bold text-sm transition-colors group">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
          <header className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Privacy & Security</h2>
            <p className="text-slate-500 font-medium">Manage how your data is protected and shared.</p>
          </header>
          <div className="space-y-4">
            {[
              { label: 'Biometric Lock', status: 'Enabled', icon: ShieldCheck },
              { label: 'Two-Factor Auth', status: 'Setup', icon: Smartphone },
              { label: 'Data Encryption', status: 'Active', icon: Globe },
              { label: 'Connected Devices', status: '2 Active', icon: Info }
            ].map((item, idx) => (
              <button key={idx} className="w-full glass-card p-6 rounded-2xl flex items-center justify-between group hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-300 border border-slate-50 group-hover:text-indigo-500 transition-all"><item.icon size={18} /></div>
                  <span className="text-base font-bold text-slate-800">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">{item.status}</span>
                  <ChevronRight size={18} className="text-slate-200" />
                </div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (accountSubView === 'subscription') {
      return (
        <div className="view-transition max-w-2xl mx-auto space-y-10">
          <button onClick={() => setAccountSubView(null)} className="flex items-center gap-2 text-slate-400 hover:text-rose-500 font-bold text-sm transition-colors group">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
          <div className="bg-rose-500 p-10 md:p-14 rounded-[40px] text-white space-y-8 relative overflow-hidden shadow-2xl shadow-rose-200">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 space-y-6">
               <div className="flex items-center justify-between">
                 <h3 className="text-4xl font-black italic tracking-tighter">VIDAI PRO</h3>
                 <div className="bg-white/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md">ANNUAL PLAN</div>
               </div>
               <p className="text-rose-100 font-medium text-lg leading-relaxed">Your premium cycle intelligence plan is active until July 2025. Enjoy full access to AI health forecasting.</p>
               <div className="pt-8">
                 <button className="bg-white text-rose-500 px-10 py-4 rounded-2xl font-black text-xs tracking-widest neo-button uppercase">Manage Subscription</button>
               </div>
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-rose-400/40">
               <div className="flex items-center gap-3 text-sm font-bold text-rose-50">
                  <CheckCircle2 size={18} className="text-white" /> Advanced AI Health Tracking
               </div>
               <div className="flex items-center gap-3 text-sm font-bold text-rose-50">
                  <CheckCircle2 size={18} className="text-white" /> Unlimited Resource Hub Access
               </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="view-transition max-w-2xl mx-auto space-y-12">
        <header className="text-center space-y-8">
          <div className="relative inline-block group">
            <div className="absolute inset-0 bg-rose-500 rounded-[48px] blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-500"></div>
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250" alt="Avatar" className="w-44 h-44 rounded-[48px] border-4 border-white shadow-2xl mx-auto object-cover relative z-10 group-hover:scale-[1.02] transition-transform duration-500" />
            <div className="absolute -bottom-2 -right-2 bg-rose-500 text-white p-4 rounded-2xl shadow-xl cursor-pointer neo-button z-20 border-4 border-white"><Settings size={22} /></div>
          </div>
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">{settings.name}</h2>
            <div className="flex items-center justify-center gap-2.5 text-slate-400 font-bold text-sm mt-2 uppercase tracking-[0.2em]">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> VIDAI PRO MEMBER
            </div>
          </div>
        </header>

        <div className="space-y-4">
          {[
            { id: 'personal', icon: User, label: "Profile & Biometrics", sub: "Isabella, 28 • 165cm • 60kg" },
            { id: 'subscription', icon: CreditCard, label: "My VIDAI Pro Plan", sub: "Annual billing active • July 2025" },
            { id: 'security', icon: ShieldCheck, label: "Privacy & Encryption", sub: "End-to-end data security" },
            { id: 'notifications', icon: Bell, label: "Smart Reminders", sub: "Configure daily wellness alerts" },
            { id: 'support', icon: HelpCircle, label: "Support & FAQs", sub: "Get help from our health experts" },
            { id: 'share', icon: Share2, label: "Gift VIDAI Pro", sub: "Refer friends and get rewards" }
          ].map((item, idx) => (
            <button 
              key={idx} 
              onClick={() => setAccountSubView(item.id)}
              className="w-full glass-card p-7 rounded-[32px] flex items-center justify-between hover:bg-slate-50 transition-all border-slate-100 group shadow-sm"
            >
              <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-400 border border-slate-50 group-hover:text-rose-500 group-hover:bg-rose-50 transition-all shadow-sm"><item.icon size={24} strokeWidth={2} /></div>
                 <div className="text-left">
                    <p className="text-lg font-extrabold text-slate-800 tracking-tight">{item.label}</p>
                    <p className="text-xs text-slate-400 font-semibold mt-1 tracking-tight">{item.sub}</p>
                 </div>
              </div>
              <ChevronRight size={22} className="text-slate-200 group-hover:translate-x-1 group-hover:text-rose-500 transition-all" />
            </button>
          ))}
          <button className="w-full p-8 text-rose-500 font-extrabold text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-rose-50 rounded-3xl transition-all mt-10 hover:shadow-inner">
             <LogOut size={20} /> LOG OUT
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#fffbfc] text-slate-900 selection:bg-rose-500 selection:text-white">
      {/* Background visual depth */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-rose-100/20 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-100/20 blur-[150px] rounded-full pointer-events-none -z-10"></div>

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-28 xl:w-80 h-screen glass-card sticky top-0 border-r border-slate-100 z-50 p-10 justify-between bg-white/70">
        <div className="space-y-20">
          <div className="flex items-center gap-5 px-4 group cursor-pointer" onClick={() => {setView('dashboard'); setAccountSubView(null);}}>
             <div className="w-14 h-14 bg-rose-500 rounded-[22px] flex items-center justify-center text-white shadow-2xl shadow-rose-200 group-hover:scale-110 transition-transform duration-500">
                <div className="font-black italic text-3xl tracking-tighter">V</div>
             </div>
             <span className="text-3xl font-black text-slate-900 tracking-tighter hidden xl:block uppercase">VIDAI</span>
          </div>
          <nav className="space-y-5">
             <NavItem icon={Home} target="dashboard" label="Home" active={view === 'dashboard'} />
             <NavItem icon={CalendarIcon} target="calendar" label="Health Calendar" active={view === 'calendar'} />
             <NavItem icon={Activity} target="tracker" label="Cycle Insights" active={view === 'tracker'} />
             <NavItem icon={BookOpen} target="articles" label="Knowledge Hub" active={view === 'articles'} />
          </nav>
        </div>
        <div className="pt-10 border-t border-slate-100">
           <NavItem icon={User} target="account" label="My Account" active={view === 'account'} />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 pt-12 lg:pt-16 px-6 md:px-12 lg:px-20 pb-44 lg:pb-16 overflow-y-auto no-scrollbar scroll-smooth">
        <div className="max-w-7xl mx-auto">
          {view === 'dashboard' && renderDashboard()}
          {view === 'calendar' && renderCalendar()}
          {view === 'tracker' && renderTracker()}
          {view === 'articles' && renderArticles()}
          {view === 'account' && renderAccount()}
        </div>
      </main>

      {/* Navigation - Mobile */}
      <nav className="lg:hidden fixed bottom-10 left-8 right-8 glass-card rounded-[36px] px-8 py-5 flex items-center justify-between z-40 shadow-2xl border-white/80 backdrop-blur-3xl">
        <button onClick={() => setView('dashboard')} className={`p-2 transition-all ${view === 'dashboard' ? 'text-rose-500 scale-125' : 'text-slate-300'}`}>
          <Home size={28} fill={view === 'dashboard' ? 'currentColor' : 'none'} strokeWidth={2.5} />
        </button>
        <button onClick={() => setView('calendar')} className={`p-2 transition-all ${view === 'calendar' ? 'text-rose-500 scale-125' : 'text-slate-300'}`}>
          <CalendarIcon size={28} fill={view === 'calendar' ? 'currentColor' : 'none'} strokeWidth={2.5} />
        </button>
        <button onClick={() => setIsLogModalOpen(true)} className="w-20 h-20 bg-rose-500 text-white rounded-[28px] flex items-center justify-center shadow-2xl -translate-y-14 active:scale-90 transition-all border-[8px] border-white ring-8 ring-rose-50/20">
          <Plus size={40} strokeWidth={3} />
        </button>
        <button onClick={() => setView('tracker')} className={`p-2 transition-all ${view === 'tracker' ? 'text-rose-500 scale-125' : 'text-slate-300'}`}>
          <Activity size={28} strokeWidth={2.5} />
        </button>
        <button onClick={() => setView('account')} className={`p-2 transition-all ${view === 'account' ? 'text-rose-500 scale-125' : 'text-slate-300'}`}>
          <User size={28} fill={view === 'account' ? 'currentColor' : 'none'} strokeWidth={2.5} />
        </button>
      </nav>

      <LogModal 
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        onSave={handleSaveLog}
        selectedDate={selectedDateForLog}
        initialLog={logs.find(l => l.date === selectedDateForLog)}
      />
    </div>
  );
};

export default App;
