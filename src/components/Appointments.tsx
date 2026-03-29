import React, { useState } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical, 
  Eye, 
  ChevronDown, 
  Stethoscope,
  CalendarDays,
  X,
  Download,
  Check,
  FileText
} from 'lucide-react';
import { APPOINTMENTS } from '../constants';
import { Appointment } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Appointments() {
  const [selectedAppt, setSelectedAppt] = useState<Appointment>(APPOINTMENTS[0]);

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto w-full">
      {/* Stats Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <CalendarDays size={20} />
            </div>
            <span className="text-xs font-bold text-secondary bg-secondary-container/30 px-2 py-1 rounded">+12%</span>
          </div>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Total Bookings</p>
          <h3 className="text-3xl font-bold font-headline text-on-surface">1,284</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
              <Check size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 px-2 py-1">Stable</span>
          </div>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Confirmed</p>
          <h3 className="text-3xl font-bold font-headline text-on-surface">842</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary/10 text-tertiary rounded-lg">
              <FileText size={20} />
            </div>
            <span className="text-xs font-bold text-error bg-error-container/30 px-2 py-1 rounded">Urgent</span>
          </div>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Pending Review</p>
          <h3 className="text-3xl font-bold font-headline text-on-surface">43</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
              <X size={20} />
            </div>
            <span className="text-xs font-bold text-slate-400 px-2 py-1">-2%</span>
          </div>
          <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Cancellations</p>
          <h3 className="text-3xl font-bold font-headline text-on-surface">18</h3>
        </div>
      </section>

      {/* View & Filters Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 bg-surface-container-low p-2 rounded-xl">
        <div className="flex items-center gap-1 bg-white p-1 rounded-lg shadow-sm">
          <button className="flex items-center gap-2 px-4 py-1.5 bg-primary text-white text-sm font-semibold rounded-md transition-all">
            Table View
          </button>
          <button className="flex items-center gap-2 px-4 py-1.5 text-slate-600 hover:bg-slate-100 text-sm font-medium rounded-md transition-all">
            Calendar
          </button>
        </div>
        <div className="flex items-center gap-3 flex-1 justify-end">
          <div className="relative">
            <select className="appearance-none bg-white border border-outline-variant/20 rounded-lg pl-4 pr-10 py-2 text-sm focus:ring-primary/20 cursor-pointer min-w-[140px]">
              <option>Status: All</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>
          <div className="relative">
            <select className="appearance-none bg-white border border-outline-variant/20 rounded-lg pl-4 pr-10 py-2 text-sm focus:ring-primary/20 cursor-pointer min-w-[160px]">
              <option>Dept: Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-outline-variant/20 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            Oct 12 - Oct 19, 2023
          </button>
        </div>
      </section>

      {/* Main Layout: Table + Detail Drawer */}
      <section className="flex gap-6 relative">
        <div className="flex-1 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Patient Name</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Doctor</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {APPOINTMENTS.map((appt) => (
                <tr 
                  key={appt.id}
                  onClick={() => setSelectedAppt(appt)}
                  className={cn(
                    "hover:bg-slate-50 transition-colors cursor-pointer group",
                    selectedAppt.id === appt.id && "bg-slate-50"
                  )}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {appt.patientAvatar ? (
                        <img src={appt.patientAvatar} alt={appt.patientName} className="w-9 h-9 rounded-full object-cover" />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary font-bold text-sm">
                          {appt.patientName.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-on-surface">{appt.patientName}</p>
                        <p className="text-xs text-slate-500">{appt.patientId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-on-surface">{appt.date}</p>
                    <p className="text-xs text-slate-500">{appt.time}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold",
                      appt.status === 'Confirmed' ? "bg-secondary-container text-on-secondary-container" : 
                      appt.status === 'Pending' ? "bg-error-container text-on-error-container" :
                      "bg-slate-200 text-slate-700"
                    )}>
                      <span className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        appt.status === 'Confirmed' ? "bg-secondary" : 
                        appt.status === 'Pending' ? "bg-error" :
                        "bg-slate-400"
                      )}></span> {appt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{appt.doctor}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-surface-container-low px-6 py-4 flex items-center justify-between">
            <p className="text-xs text-slate-500 font-medium">Showing 1 to 4 of 258 entries</p>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-md hover:bg-white transition-colors text-slate-400"><ChevronLeft size={18} /></button>
              <button className="w-8 h-8 rounded-md bg-primary text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 rounded-md hover:bg-white text-slate-600 text-xs font-medium transition-colors">2</button>
              <button className="w-8 h-8 rounded-md hover:bg-white text-slate-600 text-xs font-medium transition-colors">3</button>
              <button className="p-1.5 rounded-md hover:bg-white transition-colors text-slate-400"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedAppt.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-[420px] bg-white rounded-xl shadow-2xl border border-outline-variant/10 flex flex-col overflow-hidden h-fit sticky top-[88px]"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-start">
              <div>
                <h4 className="font-headline font-bold text-lg text-on-surface">Appointment Details</h4>
                <p className="text-xs text-slate-500 mt-1">Ref #{selectedAppt.id}</p>
              </div>
              <button className="p-1 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-250px)]">
              <div className="flex gap-4 p-4 bg-surface-container-low rounded-lg">
                <img 
                  className="w-16 h-16 rounded-xl object-cover shadow-sm" 
                  src={selectedAppt.patientAvatar || "https://images.unsplash.com/photo-1559839734-2b71f1536783?w=100&h=100&fit=crop"} 
                />
                <div>
                  <h5 className="font-bold text-on-surface">{selectedAppt.patientName}</h5>
                  <p className="text-xs text-slate-500 font-medium">Patient ID: {selectedAppt.patientId}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-tertiary-container/10 text-tertiary-container text-[10px] font-bold rounded uppercase">O+ Positive</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h6 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Schedule Information</h6>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-medium">Date</p>
                    <p className="text-sm font-semibold text-on-surface">{selectedAppt.date}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-medium">Time Slot</p>
                    <p className="text-sm font-semibold text-on-surface">{selectedAppt.time}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-medium">Service Type</p>
                    <p className="text-sm font-semibold text-on-surface">{selectedAppt.dept} Consultation</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-medium">Department</p>
                    <p className="text-sm font-semibold text-on-surface">North Wing, Room 4B</p>
                  </div>
                </div>
              </div>

              {selectedAppt.notes && (
                <div className="space-y-4">
                  <h6 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Patient History & Notes</h6>
                  <div className="p-4 border-l-4 border-primary bg-primary/5 rounded-r-lg">
                    <p className="text-xs text-on-surface-variant leading-relaxed italic">
                      "{selectedAppt.notes}"
                    </p>
                    <p className="text-[10px] text-primary font-bold mt-2">— {selectedAppt.doctor}, Aug 2023</p>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h6 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Attached Files (3)</h6>
                <div className="flex items-center gap-3 p-2 rounded-lg border border-outline-variant/20 hover:border-primary/50 transition-colors cursor-pointer group">
                  <FileText className="text-primary" size={18} />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-on-surface">Lab_Results_Aug.pdf</p>
                    <p className="text-[10px] text-slate-400">1.2 MB • Aug 14, 2023</p>
                  </div>
                  <Download className="text-slate-400 group-hover:text-primary" size={18} />
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 mt-auto">
              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-2.5 bg-white border border-outline-variant/30 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-100 transition-colors">
                  Reschedule
                </button>
                <button className="px-4 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-all shadow-md">
                  Accept Appt.
                </button>
                <button className="col-span-2 px-4 py-2.5 text-secondary text-sm font-bold rounded-lg border border-secondary/20 hover:bg-secondary/5 transition-colors">
                  Mark as Completed
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Calendar Preview */}
      <section className="space-y-4">
        <h4 className="font-headline font-bold text-xl text-on-surface">Upcoming Week Preview</h4>
        <div className="grid grid-cols-7 gap-4">
          {['Mon 12', 'Tue 13', 'Wed 14 (Today)', 'Thu 15', 'Fri 16', 'Sat 17', 'Sun 18'].map((day, i) => (
            <div 
              key={day}
              className={cn(
                "p-4 rounded-xl border shadow-sm transition-all",
                i === 2 
                  ? "bg-white border-2 border-primary scale-105 z-10" 
                  : "bg-surface-container-lowest border-outline-variant/10 opacity-60"
              )}
            >
              <p className={cn("text-xs font-bold mb-2 uppercase", i === 2 ? "text-primary" : "text-slate-400")}>{day}</p>
              {i === 2 ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                    <p className="text-[10px] font-bold text-on-surface">12 Appts</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-error"></div>
                    <p className="text-[10px] font-bold text-on-surface">2 Emergency</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Next: 09:30 AM</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="h-1 bg-slate-200 rounded-full w-full"></div>
                  <div className="h-1 bg-slate-200 rounded-full w-2/3"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
