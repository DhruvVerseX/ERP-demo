import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  DollarSign, 
  Activity, 
  ArrowUpRight, 
  Filter, 
  Download, 
  CalendarDays, 
  ChevronDown, 
  PieChart as PieIcon, 
  BarChart as BarIcon, 
  LineChart as LineIcon, 
  Target, 
  Zap 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  Legend, 
  LineChart, 
  Line 
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 45000, expenses: 32000, patients: 450 },
  { month: 'Feb', revenue: 52000, expenses: 34000, patients: 480 },
  { month: 'Mar', revenue: 48000, expenses: 31000, patients: 460 },
  { month: 'Apr', revenue: 61000, expenses: 38000, patients: 520 },
  { month: 'May', revenue: 55000, expenses: 35000, patients: 500 },
  { month: 'Jun', revenue: 67000, expenses: 40000, patients: 580 },
  { month: 'Jul', revenue: 72000, expenses: 42000, patients: 620 },
];

const DEPARTMENT_PERFORMANCE = [
  { name: 'Cardiology', value: 35, color: '#0061A4' },
  { name: 'Neurology', value: 25, color: '#006A60' },
  { name: 'Pediatrics', value: 20, color: '#BA1A1A' },
  { name: 'Emergency', value: 15, color: '#F27D26' },
  { name: 'Other', value: 5, color: '#74777F' },
];

const PATIENT_DEMOGRAPHICS = [
  { age: '0-18', count: 120 },
  { age: '19-35', count: 250 },
  { age: '36-50', count: 380 },
  { age: '51-65', count: 420 },
  { age: '65+', count: 310 },
];

export function Analytics() {
  const [timeRange, setTimeRange] = useState('Last 6 Months');

  return (
    <div className="p-6 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-on-surface headline">Clinical Analytics</h2>
          <p className="text-on-surface-variant mt-1">Real-time performance metrics and patient trends</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl border border-outline-variant/20">
            <CalendarDays size={18} className="text-on-surface-variant" />
            <span className="text-sm font-bold text-on-surface">{timeRange}</span>
            <ChevronDown size={16} className="text-on-surface-variant" />
          </div>
          <button className="p-2 bg-surface-container-low rounded-xl border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
            <Filter size={18} />
          </button>
          <button className="bg-on-surface text-surface px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md hover:opacity-90 transition-opacity">
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: '$452,300', trend: '+12.5%', icon: DollarSign, color: 'primary' },
          { label: 'Patient Volume', value: '3,420', trend: '+8.2%', icon: Users, color: 'secondary' },
          { label: 'Avg. Consultation', value: '24m', trend: '-2.1%', icon: Activity, color: 'tertiary' },
          { label: 'Success Rate', value: '94.8%', trend: '+0.5%', icon: Target, color: 'error' },
        ].map((kpi, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/20"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2 rounded-xl bg-opacity-10", `bg-${kpi.color}`)}>
                <kpi.icon className={cn(`text-${kpi.color}`)} size={20} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                kpi.trend.startsWith('+') ? "bg-secondary-container text-secondary" : "bg-error-container text-error"
              )}>
                {kpi.trend.startsWith('+') ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {kpi.trend}
              </div>
            </div>
            <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{kpi.label}</p>
            <h3 className="text-2xl font-bold text-on-surface headline">{kpi.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue & Expenses Trend */}
        <div className="lg:col-span-8 bg-surface-container-low rounded-3xl border border-outline-variant/20 p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl text-primary">
                <LineIcon size={20} />
              </div>
              <h3 className="text-lg font-bold text-on-surface headline">Financial Performance</h3>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Expenses</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0061A4" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0061A4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#74777F" strokeOpacity={0.1} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#74777F' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#74777F' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FDFBFF', 
                    borderRadius: '12px', 
                    border: '1px solid #E1E2E9',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#0061A4" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#006A60" 
                  strokeWidth={3} 
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="lg:col-span-4 bg-surface-container-low rounded-3xl border border-outline-variant/20 p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-secondary/10 rounded-xl text-secondary">
              <PieIcon size={20} />
            </div>
            <h3 className="text-lg font-bold text-on-surface headline">Dept. Distribution</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEPARTMENT_PERFORMANCE}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {DEPARTMENT_PERFORMANCE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {DEPARTMENT_PERFORMANCE.map((dept, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }} />
                  <span className="text-xs font-bold text-on-surface">{dept.name}</span>
                </div>
                <span className="text-xs font-bold text-on-surface-variant">{dept.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Demographics */}
        <div className="lg:col-span-6 bg-surface-container-low rounded-3xl border border-outline-variant/20 p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-tertiary/10 rounded-xl text-tertiary">
                <BarIcon size={20} />
              </div>
              <h3 className="text-lg font-bold text-on-surface headline">Patient Demographics</h3>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PATIENT_DEMOGRAPHICS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#74777F" strokeOpacity={0.1} />
                <XAxis 
                  dataKey="age" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#74777F' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#74777F' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#FDFBFF', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#FDFBFF', borderRadius: '12px', border: '1px solid #E1E2E9' }}
                />
                <Bar dataKey="count" fill="#0061A4" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insights & Actions */}
        <div className="lg:col-span-6 bg-surface-container-low rounded-3xl border border-outline-variant/20 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-error/10 rounded-xl text-error">
              <Zap size={20} />
            </div>
            <h3 className="text-lg font-bold text-on-surface headline">AI-Driven Insights</h3>
          </div>
          <div className="space-y-4">
            {[
              { 
                title: 'Revenue Growth Opportunity', 
                desc: 'Cardiology billing cycles are 15% slower than average. Implementing automated coding could recover $12k/mo.',
                type: 'positive' 
              },
              { 
                title: 'Patient Retention Alert', 
                desc: 'Patient follow-up rate dropped by 4% in Pediatrics. Recommend triggering automated SMS reminders.',
                type: 'warning' 
              },
              { 
                title: 'Resource Optimization', 
                desc: 'Lab utilization peaks between 10 AM - 12 PM. Consider shifting non-urgent appointments to afternoon slots.',
                type: 'neutral' 
              }
            ].map((insight, i) => (
              <div key={i} className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/10 group hover:border-primary/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-on-surface">{insight.title}</h4>
                  <ArrowUpRight className="text-on-surface-variant group-hover:text-primary transition-colors" size={16} />
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">{insight.desc}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-primary text-white font-bold rounded-xl shadow-md hover:opacity-90 transition-opacity">
            Generate Full Audit
          </button>
        </div>
      </div>
    </div>
  );
}
