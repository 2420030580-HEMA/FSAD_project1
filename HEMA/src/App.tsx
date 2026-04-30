import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line
} from 'recharts';
import { 
  ShieldAlert, ShieldCheck, LayoutDashboard, History, Settings, Info, Mail, 
  Menu, X, LogOut, User, Search, TrendingUp, AlertCircle, CreditCard, Clock, MapPin,
  ChevronRight, ArrowRight, Github, Linkedin, Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utilities ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data for Charts ---
const fraudStats = [
  { name: 'Jan', fraud: 45, safe: 1200 },
  { name: 'Feb', fraud: 52, safe: 1100 },
  { name: 'Mar', fraud: 38, safe: 1350 },
  { name: 'Apr', fraud: 65, safe: 1050 },
  { name: 'May', fraud: 48, safe: 1400 },
];

const cardTypeData = [
  { name: 'Visa', value: 400 },
  { name: 'Mastercard', value: 300 },
  { name: 'Amex', value: 150 },
  { name: 'Discovery', value: 50 },
];
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

// --- Components ---

const Navbar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white/5 backdrop-blur-xl border-b border-white/10 z-50 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-2">
        <button onClick={onMenuClick} className="p-2 hover:bg-white/5 rounded-lg md:hidden text-slate-400">
          <Menu size={20} />
        </button>
        <Link to="/" className="flex items-center gap-3 text-blue-400 font-bold text-xl tracking-tight">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldAlert size={18} className="text-white" />
          </div>
          <span className="hidden sm:inline text-white">SENTINEL</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
            <button onClick={handleLogout} className="p-2 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-full transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/20">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const location = useLocation();
  
  const menuItems = [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Fraud Detection', icon: Search, path: '/detect' },
    { title: 'History', icon: History, path: '/history' },
    { title: 'About Project', icon: Info, path: '/about' },
    { title: 'Contact', icon: Mail, path: '/contact' },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed left-0 top-16 bottom-0 w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 z-40 transition-transform duration-300 md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => onClose()}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                location.pathname === item.path 
                  ? "bg-blue-500/10 border-r-2 border-blue-500 text-blue-400" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <div className={cn(
                "w-2 h-2 rounded-full transition-all",
                location.pathname === item.path ? "bg-blue-500" : "bg-transparent border border-slate-600 group-hover:border-slate-400"
              )} />
              {item.title}
            </Link>
          ))}
        </div>

        <div className="absolute bottom-8 left-4 right-4 p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-slate-500 mb-1 font-medium italic">System Status</div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> 
            Model Node Active
          </div>
        </div>
      </aside>
    </>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/';

  if (isAuthPage) return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="pt-20 pb-12 md:pl-64 transition-all duration-300">
        <div className="px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
          {children}
        </div>
      </main>
    </div>
  );
};

// --- Page Components ---

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-blue-500/30">
      {/* Hero Section */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3 text-blue-400 font-bold text-2xl tracking-tighter">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldAlert size={24} className="text-white" />
          </div>
          <span className="text-white tracking-widest">SENTINEL</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          <a href="#features" className="hover:text-white transition-colors">Vector Logs</a>
          <a href="#about" className="hover:text-white transition-colors">Neural Specs</a>
          <Link to="/login" className="px-6 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors text-white">Console Login</Link>
          <Link to="/signup" className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 border border-blue-400/30">Initialize Access</Link>
        </div>
      </nav>

      <section className="px-6 py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" /> Global Node Mesh Active
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
            SECURE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">NETWORK</span> WITH NEURAL DEFENSE.
          </h1>
          <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-lg italic font-medium">
            Deploy advanced inference models to intercept fraudulent vectors before they saturate your gateway. Real-time anomaly detection at the edge.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/login" className="flex items-center justify-center gap-3 px-10 py-5 bg-white text-gray-900 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-2xl shadow-white/10 group">
              Access Console <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="flex items-center justify-center gap-3 px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all backdrop-blur-md">
              View Protocols
            </Link>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-[120px] -z-10 animate-pulse duration-[4000ms]" />
          <div className="glass-card !p-8 shadow-2xl shadow-black/60 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <ShieldAlert size={120} className="text-white" />
            </div>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="font-black text-white uppercase tracking-widest text-sm mb-1">Inference Stream</h3>
                <p className="text-[10px] text-slate-500 font-bold">NODE: US-EAST-01</p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-black rounded-full border border-emerald-500/30 animate-pulse">OPTIMAL</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fraudStats.slice(-3)}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Bar dataKey="fraud" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={40} />
                  <Bar dataKey="safe" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-5">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30 scale-x-[-1]">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-sm font-black text-white tracking-tight">PROTECTION ACTIVE</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest tracking-widest">99.98% Anomaly Precision</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">
              Core Architecture
            </div>
            <h2 className="text-5xl font-black text-white mb-6 tracking-tighter italic uppercase">DEFENSE PROTOCOLS</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">Modular security blocks designed to integrate seamlessly into your existing financial pipeline.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldAlert, title: "Neural Latency", desc: "Inference pipelines delivering detection responses under 150ms." },
              { icon: TrendingUp, title: "Autonomous Learning", desc: "Edge-computed reinforcement learning that pivots as fraud vectors shift." },
              { icon: LayoutDashboard, title: "Visceral Analytics", desc: "Holographic dashboards mapped to real-time global transaction flow." }
            ].map((f, i) => (
              <div key={i} className="glass-card hover:bg-white/10 hover:translate-y-[-8px] group">
                <div className="w-14 h-14 bg-white/5 text-blue-400 flex items-center justify-center rounded-2xl mb-8 border border-white/5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-black text-white mb-3 uppercase tracking-tight italic tracking-widest">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed font-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3 text-white/40 font-bold text-xl tracking-tighter grayscale opacity-50">
              <ShieldAlert size={28} />
              <span className="tracking-widest capitalize">SENTINEL_PROTOCOL</span>
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-600">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Logs</a>
              <a href="#" className="hover:text-white transition-colors">Status</a>
              <span className="text-slate-800">v2.4.19</span>
            </div>
         </div>
      </footer>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Monitoring Dashboard</h1>
          <p className="text-slate-400">Overview of system health and recent alerts.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/detect" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
            <Search size={18} /> New Scan
          </Link>
          <button className="px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-xl text-sm font-bold hover:bg-white/10 transition-all">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Scanned', value: '12,482', color: 'blue' },
          { label: 'Flagged Transactions', value: '142', color: 'red' },
          { label: 'Safe Transactions', value: '12,340', color: 'green' },
          { label: 'Avg. Confidence', value: '98.2%', color: 'orange' },
        ].map((stat, i) => (
          <div key={i} className="glass-card flex flex-col justify-center">
            <p className="text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">{stat.label}</p>
            <p className={cn("text-2xl font-bold", stat.color === 'blue' ? 'text-blue-400' : stat.color === 'red' ? 'text-red-400' : stat.color === 'green' ? 'text-emerald-400' : 'text-orange-400')}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card">
          <h3 className="font-bold text-white mb-6">Historical Detection Accuracy</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fraudStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.3)' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Line type="monotone" dataKey="fraud" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="safe" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="font-bold text-white mb-6">Risk by Card Type</h3>
          <div className="h-64 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cardTypeData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {cardTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-4 w-full">
              {cardTypeData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetectPage = () => {
  const [formData, setFormData] = useState({
    amount: '',
    time: '12:00',
    location: '',
    cardType: 'Visa'
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { prediction: string, confidence: number, explanation: string }>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white">Fraud Analysis Console</h1>
        <p className="text-slate-400">Input transaction details to analyze risk levels in real-time.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 glass-card">
          <h2 className="text-lg font-medium text-white mb-6">Analyze Transaction</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Transaction Amount ($)
              </label>
              <input 
                required
                type="number" 
                placeholder="0.00"
                className="glass-input w-full"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Time of Transaction
              </label>
              <input 
                required
                type="time" 
                className="glass-input w-full"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Merchant Category / Location
              </label>
              <input 
                required
                type="text" 
                placeholder="e.g. Online Retail"
                className="glass-input w-full"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Card Provider
              </label>
              <select 
                className="glass-input w-full"
                value={formData.cardType}
                onChange={(e) => setFormData({...formData, cardType: e.target.value})}
              >
                <option value="Visa">Visa Gold Business</option>
                <option value="Mastercard">Mastercard Premium</option>
                <option value="Amex">American Express Platinum</option>
                <option value="Discovery">Discovery International</option>
              </select>
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl mt-4 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Run Detection Model <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <div className="md:col-span-7 relative min-h-[450px]">
          <AnimatePresence mode="wait">
            {!loading && !result && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                  <ShieldCheck size={32} className="text-slate-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Engine Unit Ready</h3>
                <p className="text-slate-400 max-w-xs">Waiting for transaction metadata to begin neural pattern matching.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 border-4 border-white/5 rounded-full" />
                  <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldAlert size={32} className="text-blue-500 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Running Inference...</h3>
                <p className="text-slate-400">Processing signals through Sentinel ML Pipeline.</p>
              </motion.div>
            )}

            {result && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 h-full flex flex-col gap-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-400 mb-2">Scan Result</div>
                    <div className={cn(
                      "text-2xl font-bold",
                      result.prediction === 'Fraud' ? "text-red-400" : "text-emerald-400"
                    )}>
                      {result.prediction === 'Fraud' ? "FRAUD DETECTED" : "SECURE"}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">
                      Confidence: {result.confidence}%
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-400 mb-2">Processing Node</div>
                    <div className="text-2xl font-bold text-white">SENT-v4</div>
                    <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1 uppercase font-bold tracking-widest">
                       <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Active
                    </div>
                  </div>
                </div>

                <div className={cn(
                  "flex-1 p-8 rounded-2xl border flex flex-col items-center justify-center text-center",
                  result.prediction === 'Fraud' ? "bg-red-500/5 border-red-500/20" : "bg-emerald-500/5 border-emerald-500/20"
                )}>
                   <div className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center mb-6 border shadow-2xl",
                      result.prediction === 'Fraud' ? "bg-red-500/20 border-red-500/30 shadow-red-500/20" : "bg-emerald-500/20 border-emerald-500/30 shadow-emerald-500/20"
                    )}>
                      {result.prediction === 'Fraud' ? <ShieldAlert size={40} className="text-red-400" /> : <ShieldCheck size={40} className="text-emerald-400" />}
                    </div>
                  <h2 className={cn(
                    "text-3xl font-black mb-4",
                    result.prediction === 'Fraud' ? "text-red-400" : "text-emerald-400"
                  )}>
                    {result.prediction === 'Fraud' ? "PATTERN ANOMALY!" : "INTEGRITY GUARANTEED"}
                  </h2>
                  <div className="bg-slate-900/60 p-5 rounded-xl border border-white/5 max-w-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">Model Explanation</p>
                    <p className="text-sm text-slate-300 leading-relaxed italic">
                      "{result.explanation}"
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const HistoryPage = () => {
  const [data, setData] = useState<any[]>([]);

  useMemo(async () => {
    const res = await fetch('/api/transactions');
    const json = await res.json();
    setData(json);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold text-white uppercase tracking-tight">Transaction Stream</h1>
        <p className="text-slate-400">Audit logs for real-time payment gateway traffic.</p>
      </div>

      <div className="glass-card !p-0 overflow-hidden shadow-2xl shadow-black/20">
        <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/2">
          <h3 className="text-lg font-medium text-white">Live Ledger</h3>
          <div className="flex gap-2">
            <span className="px-2 py-1 bg-red-500/20 text-red-400 text-[10px] rounded border border-red-500/30 font-bold uppercase">3 Alerts</span>
            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] rounded border border-emerald-500/30 font-bold uppercase">41 Safe</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Merchant</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Timestamp</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {data.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500 tracking-tighter">#TR-{tx.id + 9000}</td>
                  <td className="px-6 py-4 text-sm font-medium">{tx.location}</td>
                  <td className="px-6 py-4 text-sm font-bold text-white">${tx.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{tx.time.split(' ')[1] || tx.time}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest",
                      tx.status === 'Fraud' ? "text-red-400 bg-red-400/10 border border-red-400/20" : "text-emerald-400 bg-emerald-400/10 border border-emerald-400/20"
                    )}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Inside the Neural Network</h1>
        <p className="text-slate-400 text-lg">Uncovering the signal within the noise of financial data.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-card">
          <h2 className="text-2xl font-bold text-white mb-6">Our Algorithm</h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>
              SENTINEL utilizes a <strong>Hybrid Ensemble Model</strong>, blending traditional Logistic Regression for linear feature importance with a Random Forest architecture for non-linear anomaly detection.
            </p>
            <p>
              Key features analyzed include <strong>Temporal Velocity</strong> (frequency of card usage), <strong>Geographical Deviance</strong>, and <strong>Transactional Deviation</strong> from habitual spending caps.
            </p>
          </div>
        </div>
        <div className="glass-card">
          <h2 className="text-2xl font-bold text-white mb-6">Tech Stack</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: 'React 19', d: 'Frontend Library' },
              { t: 'Vite', d: 'Next-gen Build Tool' },
              { t: 'Express', d: 'Node.js Backend' },
              { t: 'Tailwind 4', d: 'Modern Styling' },
              { t: 'Recharts', d: 'Data Visualization' },
              { t: 'Lucide', d: 'Icon System' },
            ].map((tech, i) => (
              <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                <p className="font-bold text-blue-400">{tech.t}</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-tighter">{tech.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-blue-600/10 border border-blue-500/20 rounded-[2rem] p-12 text-center backdrop-blur-md">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to see it in action?</h2>
        <Link to="/detect" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20">
          Try Inference Model <ChevronRight size={20} />
        </Link>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const [sent, setSent] = useState(false);
  
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in scale-in-95 duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white">Direct Transmission</h1>
        <p className="text-slate-400">Technical support or custom model integration.</p>
      </div>

      <div className="glass-card shadow-2xl shadow-black/40 p-8 md:p-12 !rounded-[2.5rem]">
        {sent ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 border border-emerald-500/30">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-2xl font-bold text-white">Transmission Received!</h2>
            <p className="text-slate-400 mt-2">Our laboratory team will review your query within 24 hours.</p>
            <button onClick={() => setSent(false)} className="mt-8 text-blue-400 font-bold hover:underline">Send another transmission</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Identified Name</label>
              <input required type="text" className="glass-input w-full" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Secure Email</label>
              <input required type="email" className="glass-input w-full" placeholder="john@company.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inquiry Vector</label>
              <select className="glass-input w-full uppercase text-[10px] font-bold tracking-widest">
                <option>Technical Support</option>
                <option>Model Collaboration</option>
                <option>General Inquiry</option>
                <option>Others</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Payload Data</label>
              <textarea rows={4} className="glass-input w-full resize-none" placeholder="Describe your inquiry..."></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20">
              Initialize Transmission
            </button>
          </form>
        )}
      </div>

      <div className="flex justify-center gap-6 text-slate-500">
        <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
        <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin size={20} /></a>
        <a href="#" className="hover:text-blue-400 transition-colors"><Github size={20} /></a>
      </div>
    </div>
  );
};

const AuthPage = ({ mode }: { mode: 'login' | 'signup' }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    localStorage.setItem('user', JSON.stringify(data.user));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-[#0f172a] text-slate-200">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-8 animate-in slide-in-from-left-4 duration-500">
          <Link to="/" className="inline-flex items-center gap-3 text-blue-400 font-bold mb-8">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldAlert size={24} className="text-white" />
            </div>
            <span className="text-white text-3xl tracking-tight">SENTINEL</span>
          </Link>
          
          <div>
            <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">
              {mode === 'login' ? 'Authorization' : 'System Access'}
            </h1>
            <p className="text-slate-400">{mode === 'login' ? 'Provide security credentials to continue.' : 'Create a unique identity in the Sentinel network.'}</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Network Email</label>
              <input 
                required
                type="email" 
                className="glass-input w-full" 
                placeholder="operator@sentinel.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Secure Password</label>
                {mode === 'login' && <Link to="#" className="text-[10px] text-blue-400 font-bold hover:underline uppercase tracking-tighter">Bypass recovery</Link>}
              </div>
              <input 
                required
                type="password" 
                className="glass-input w-full" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-[0.98]">
              {mode === 'login' ? 'Authenticate' : 'Register Node'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 uppercase font-bold tracking-tight">
            {mode === 'login' ? "New Operator?" : "Already Authorized?"}{' '}
            <Link to={mode === 'login' ? '/signup' : '/login'} className="text-blue-400 font-bold hover:underline">
              {mode === 'login' ? 'Request Access' : 'Secure Login'}
            </Link>
          </p>
        </div>
      </div>
      <div className="hidden lg:block lg:w-1/2 bg-[#0f172a] relative overflow-hidden border-l border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.15)_0%,transparent_60%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
          <div className="bg-white/5 backdrop-blur-md p-1 rounded-3xl mb-8 border border-white/10 shadow-2xl">
            <div className="bg-[#0f172a] p-12 rounded-[1.5rem]">
              <ShieldCheck size={100} className="text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 uppercase tracking-tighter">Inference Node active</h2>
          <p className="text-slate-400 max-w-sm leading-relaxed italic">"Join the global network of Sentinel nodes monitoring over $42B in digital transaction volume daily."</p>
        </div>
      </div>
    </div>
  );
};

// --- App Root ---

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/detect" element={<DetectPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
