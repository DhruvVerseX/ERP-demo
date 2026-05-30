import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  UserPlus,
  FlaskConical,
  FileText,
  CalendarDays,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const bookingData = [
  { name: "MON", value: 60 },
  { name: "TUE", value: 75 },
  { name: "WED", value: 45 },
  { name: "THU", value: 90 },
  { name: "FRI", value: 70 },
  { name: "SAT", value: 30 },
  { name: "SUN", value: 20 },
];

const acceptanceData = [
  { name: "Accepted", value: 1130, color: "#00478d" },
  { name: "Rejected", value: 154, color: "#eceef0" },
];

export function Dashboard() {
  return (
    <div className="p-10 space-y-10">
      {/* KPI Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-primary-container/10"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary/5 rounded-lg text-primary">
              <CalendarDays size={20} />
            </div>
            <span className="text-xs font-bold text-on-secondary-container bg-secondary-container/30 px-2 py-1 rounded-full">
              +12.5%
            </span>
          </div>
          <p className="text-xs text-outline font-medium">Total Appointments</p>
          <h3 className="text-3xl font-bold font-headline mt-1">1,284</h3>
          <p className="text-[10px] text-outline mt-2 italic">
            Since last 30 days
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-transparent"
        >
          <div className="flex justify-between items-center mb-4">
            <p className="text-xs text-outline font-medium">Today's Progress</p>
            <span className="text-xs font-bold text-primary">42 / 60</span>
          </div>
          <h3 className="text-3xl font-bold font-headline mb-4">70%</h3>
          <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full rounded-full"
              style={{ width: "70%" }}
            ></div>
          </div>
          <p className="text-[10px] text-outline mt-3">
            Peak expected at 14:00 PM
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-transparent"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-error/5 rounded-lg text-error">
              <Clock size={20} />
            </div>
          </div>
          <p className="text-xs text-outline font-medium">Pending Approvals</p>
          <h3 className="text-3xl font-bold font-headline mt-1">18</h3>
          <div className="flex items-center gap-1 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
            <p className="text-[10px] text-error font-semibold">
              4 Urgent priority
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-transparent relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary/5 rounded-lg text-secondary">
              <XCircle size={20} />
            </div>
          </div>
          <p className="text-xs text-outline font-medium">Cancellations</p>
          <h3 className="text-3xl font-bold font-headline mt-1">2.4%</h3>
          <div className="absolute bottom-0 left-0 w-full h-12 opacity-20">
            <svg
              className="w-full h-full text-secondary fill-current"
              viewBox="0 0 100 20"
            >
              <path d="M0 20 V15 Q25 5 50 15 T100 10 V20 Z"></path>
            </svg>
          </div>
        </motion.div>
      </section>

      {/* Main Charts Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold text-on-surface">
                Weekly Booking Trends
              </h3>
              <p className="text-sm text-outline">
                Volume comparison between OPD and Emergency
              </p>
            </div>
            <select className="bg-surface-container-low border-none rounded-lg text-xs font-semibold py-1.5 px-3 focus:ring-0">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eceef0"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fontWeight: 700, fill: "#727783" }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip
                  cursor={{ fill: "#f2f4f6" }}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#00478d"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                >
                  {bookingData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.value > 80 ? "#00478d" : "#00478dcc"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col items-center">
          <div className="w-full mb-8">
            <h3 className="text-xl font-bold text-on-surface">
              Acceptance Rate
            </h3>
            <p className="text-sm text-outline">Overall request efficiency</p>
          </div>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={acceptanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {acceptanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semi-bold font-headline">88%</span>
              <span className="text-[10px] font-bold text-outline uppercase">
                Optimal
              </span>
            </div>
          </div>
          <div className="mt-auto w-full space-y-3">
            <div className="flex justify-between text-xs">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>{" "}
                Accepted
              </span>
              <span className="font-bold">1,130</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-surface-container-high"></span>{" "}
                Rejected
              </span>
              <span className="font-bold">154</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Layout: Recent Activity & Quick Actions */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-on-surface">
              Real-time Activity
            </h3>
            <button className="text-primary text-xs font-bold hover:underline">
              View All Log
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-surface-container-low/50 hover:bg-surface-container-low transition-colors rounded-xl">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  alt="Patient"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">
                  Sarah Jenkins{" "}
                  <span className="text-outline font-normal">
                    checked in for Cardiology
                  </span>
                </p>
                <p className="text-[10px] text-outline">
                  Today, 09:42 AM • Dr. Robertson
                </p>
              </div>
              <span className="px-2 py-1 bg-secondary-container/30 text-on-secondary-container text-[10px] font-bold rounded">
                ARRIVED
              </span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-surface-container-low/50 hover:bg-surface-container-low transition-colors rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">
                  New Appointment Request{" "}
                  <span className="text-outline font-normal">
                    by Mark Vance
                  </span>
                </p>
                <p className="text-[10px] text-outline">
                  Today, 09:15 AM • General Wellness
                </p>
              </div>
              <div className="flex gap-2">
                <button className="p-1.5 text-primary hover:bg-primary/10 rounded">
                  <TrendingUp size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-surface-container-highest p-6 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow group">
                <UserPlus
                  className="text-primary mb-2 group-hover:scale-110 transition-transform"
                  size={20}
                />
                <span className="text-[11px] font-bold text-on-surface">
                  Add Patient
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow group">
                <FlaskConical
                  className="text-primary mb-2 group-hover:scale-110 transition-transform"
                  size={20}
                />
                <span className="text-[11px] font-bold text-on-surface">
                  Lab Order
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow group">
                <FileText
                  className="text-primary mb-2 group-hover:scale-110 transition-transform"
                  size={20}
                />
                <span className="text-[11px] font-bold text-on-surface">
                  Generate Report
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow group">
                <CalendarDays
                  className="text-primary mb-2 group-hover:scale-110 transition-transform"
                  size={20}
                />
                <span className="text-[11px] font-bold text-on-surface">
                  Staff Rota
                </span>
              </button>
            </div>
          </div>

          <div className="bg-primary p-6 rounded-xl text-white relative overflow-hidden shadow-xl shadow-primary/20">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">System Maintenance</h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Schedule maintenance update tonight at 02:00 AM. Database
                backups will be performed.
              </p>
              <button className="mt-4 text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-colors">
                Acknowledge
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <ShieldCheck size={120} />
            </div>
          </div>
        </div>
      </section>

      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50">
        <Zap size={24} fill="currentColor" />
      </button>
    </div>
  );
}
