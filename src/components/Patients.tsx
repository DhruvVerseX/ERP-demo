import React, { useState } from "react";
import {
  Download,
  UserPlus,
  Filter,
  Edit3,
  Share2,
  Phone,
  Mail,
  AlertTriangle,
  Activity,
  Wind,
  MoreVertical,
  CreditCard,
} from "lucide-react";
import { PATIENTS } from "../constants";
import { Patient } from "../types";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Patients() {
  const [selectedPatient, setSelectedPatient] = useState<Patient>(PATIENTS[0]);

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-bold font-headline text-on-surface">
            Patient Longitudinal Record
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Viewing 2,482 total patient entries
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-primary font-semibold text-sm hover:bg-primary/5 rounded-lg transition-colors">
            <Download size={18} />
            Export Report
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary to-primary-container text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all">
            <UserPlus size={18} />
            Add Patient
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Patient List */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm border border-slate-100">
            <div className="p-4 bg-white/50 flex justify-between items-center border-b border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Recent Records
              </h4>
              <Filter className="text-slate-400 cursor-pointer" size={16} />
            </div>
            <div className="divide-y divide-slate-100 max-h-[700px] overflow-y-auto no-scrollbar">
              {PATIENTS.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className={cn(
                    "p-4 cursor-pointer transition-all",
                    selectedPatient.id === patient.id
                      ? "bg-white border-l-4 border-primary"
                      : "hover:bg-white/50",
                  )}
                >
                  <div className="flex items-center gap-4">
                    {patient.avatar ? (
                      <img
                        src={patient.avatar}
                        alt={patient.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-primary font-bold text-lg">
                        {patient.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-sm text-on-surface truncate">
                        {patient.name}
                      </h5>
                      <p className="text-[11px] text-slate-500">
                        ID: #{patient.id}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                          patient.status === "Critical"
                            ? "bg-error-container text-on-error-container"
                            : "bg-secondary-container text-on-secondary-container",
                        )}
                      >
                        {patient.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPatient.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-slate-100 flex gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center text-white text-3xl font-headline font-semi-bold shadow-lg">
                      {selectedPatient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <button className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-lg shadow-md border border-slate-100 hover:text-primary transition-colors">
                      <Edit3 size={18} />
                    </button>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold font-headline text-on-surface">
                          {selectedPatient.name}
                        </h3>
                        <p className="text-slate-500 text-sm">
                          {selectedPatient.gender} • {selectedPatient.age} Years
                          • {selectedPatient.bloodGroup}
                        </p>
                      </div>
                      <button className="bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-100 flex items-center gap-2">
                        <Share2 size={14} />
                        Share Profile
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="flex items-center gap-3">
                        <Phone className="text-slate-400" size={18} />
                        <span className="text-sm font-medium">
                          {selectedPatient.phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="text-slate-400" size={18} />
                        <span className="text-sm font-medium">
                          {selectedPatient.email}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-error-container/20 p-6 rounded-xl border border-error/10 relative overflow-hidden">
                  <h4 className="text-xs font-bold text-error uppercase tracking-widest flex items-center gap-2 mb-4">
                    <AlertTriangle size={18} />
                    Critical Alerts
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 p-2.5 rounded-lg text-xs border border-error/5">
                      <p className="font-bold text-error">Penicillin Allergy</p>
                      <p className="text-slate-600 mt-1">
                        Severe anaphylactic risk
                      </p>
                    </div>
                    <div className="bg-white/60 p-2.5 rounded-lg text-xs border border-error/5">
                      <p className="font-bold text-error">Type 2 Diabetes</p>
                      <p className="text-slate-600 mt-1">
                        Last A1C: 7.8% (Elevated)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex border-b border-slate-100">
                  <button className="px-8 py-4 text-sm font-bold text-primary border-b-2 border-primary">
                    Overview
                  </button>
                  <button className="px-8 py-4 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors">
                    Lab Results
                  </button>
                  <button className="px-8 py-4 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors">
                    Medications
                  </button>
                  <button className="px-8 py-4 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors">
                    Documents
                  </button>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-2 gap-12">
                    <section>
                      <div className="flex justify-between items-center mb-6">
                        <h4 className="text-lg font-bold font-headline text-on-surface">
                          Chronic Conditions
                        </h4>
                        <button className="text-xs font-bold text-primary">
                          View Full History
                        </button>
                      </div>
                      <div className="space-y-4">
                        {selectedPatient.conditions.map((condition) => (
                          <div
                            key={condition.id}
                            className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100"
                          >
                            <div
                              className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center",
                                condition.type === "cardio"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-teal-100 text-teal-600",
                              )}
                            >
                              {condition.type === "cardio" ? (
                                <Activity size={20} />
                              ) : (
                                <Wind size={20} />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-sm">
                                {condition.name}
                              </p>
                              <p className="text-xs text-slate-500 mt-1">
                                {condition.notes}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <div className="flex justify-between items-center mb-6">
                        <h4 className="text-lg font-bold font-headline text-on-surface">
                          Timeline
                        </h4>
                        <button className="text-xs font-bold text-primary">
                          Schedule New
                        </button>
                      </div>
                      <div className="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                        {selectedPatient.timeline.map((event) => (
                          <div
                            key={event.id}
                            className={cn(
                              "relative",
                              event.type === "past" && "opacity-60",
                            )}
                          >
                            <div
                              className={cn(
                                "absolute -left-[27px] top-1 w-3 h-3 rounded-full border-4 border-white shadow-sm",
                                event.type === "upcoming"
                                  ? "bg-primary"
                                  : "bg-slate-300",
                              )}
                            ></div>
                            <div className="flex justify-between items-start">
                              <div>
                                <p
                                  className={cn(
                                    "text-xs font-bold",
                                    event.type === "upcoming"
                                      ? "text-primary"
                                      : "text-slate-500",
                                  )}
                                >
                                  {event.type === "upcoming"
                                    ? "UPCOMING - "
                                    : ""}
                                  {event.date}
                                </p>
                                <p className="font-bold text-sm mt-1">
                                  {event.title}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {event.doctor} • {event.location}
                                </p>
                              </div>
                              <MoreVertical
                                className="text-slate-400 cursor-pointer"
                                size={18}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-slate-100">
                  <h4 className="text-sm font-bold font-headline mb-4 flex items-center gap-2">
                    <Activity className="text-primary" size={18} />
                    Latest Vitals
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">
                        BPM
                      </p>
                      <p className="text-xl font-headline font-semi-bold text-on-surface">
                        {selectedPatient.vitals.bpm}
                      </p>
                      <p className="text-[9px] text-secondary font-bold">
                        NORMAL
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">
                        BP
                      </p>
                      <p className="text-xl font-headline font-semi-bold text-on-surface">
                        {selectedPatient.vitals.bp}
                      </p>
                      <p className="text-[9px] text-secondary font-bold">
                        STABLE
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">
                        SpO2
                      </p>
                      <p className="text-xl font-headline font-semi-bold text-on-surface">
                        {selectedPatient.vitals.spo2}%
                      </p>
                      <p className="text-[9px] text-secondary font-bold">
                        IDEAL
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold font-headline mb-1">
                      Insurance Policy
                    </h4>
                    <p className="text-xs text-slate-500">
                      {selectedPatient.insurance.provider} • #
                      {selectedPatient.insurance.policyNumber}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span className="text-[10px] font-bold text-on-secondary-container uppercase">
                        {selectedPatient.insurance.status} COVERAGE
                      </span>
                    </div>
                  </div>
                  <div className="w-16 h-10 bg-slate-100 rounded border border-dashed border-slate-300 flex items-center justify-center">
                    <CreditCard className="text-slate-400" size={24} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
