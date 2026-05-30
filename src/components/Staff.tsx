import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  MoreVertical,
  Mail,
  Phone,
  Calendar,
  Clock,
  Award,
  FileText,
  Shield,
  Activity,
  ArrowUpRight,
  ChevronRight,
  UserPlus,
  Users,
  Briefcase,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const STAFF_MEMBERS = [
  {
    id: "ST-001",
    name: "Dr. Sarah Mitchell",
    role: "Senior Cardiologist",
    department: "Cardiology",
    status: "active",
    email: "s.mitchell@viruj.health",
    phone: "+1 (555) 012-3456",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71f1536780?w=400&h=400&fit=crop",
    joined: "2021-03-15",
    patients: 124,
    rating: 4.9,
    schedule: "Mon - Fri, 09:00 - 17:00",
    specialization: ["Interventional Cardiology", "Heart Failure"],
    education: "Johns Hopkins University School of Medicine",
    experience: "12 Years",
    bio: "Specializing in complex cardiovascular procedures with a focus on minimally invasive techniques. Lead researcher for the HeartSync initiative.",
  },
  {
    id: "ST-002",
    name: "Dr. James Wilson",
    role: "Neurologist",
    department: "Neurology",
    status: "active",
    email: "j.wilson@viruj.health",
    phone: "+1 (555) 012-3457",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
    joined: "2022-01-10",
    patients: 89,
    rating: 4.8,
    schedule: "Tue - Sat, 08:00 - 16:00",
    specialization: ["Neuro-oncology", "Epilepsy"],
    education: "Stanford University School of Medicine",
    experience: "8 Years",
    bio: "Dedicated to advancing neurological diagnostics through AI-assisted imaging. Published author in the Journal of Neuroscience.",
  },
  {
    id: "ST-003",
    name: "Nurse Elena Rodriguez",
    role: "Head Nurse",
    department: "Emergency",
    status: "on-leave",
    email: "e.rodriguez@viruj.health",
    phone: "+1 (555) 012-3458",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
    joined: "2020-06-22",
    patients: 210,
    rating: 4.95,
    schedule: "Rotating Shifts",
    specialization: ["Critical Care", "Trauma Management"],
    education: "University of Pennsylvania School of Nursing",
    experience: "15 Years",
    bio: "Expert in emergency response and trauma care coordination. Recipient of the 2023 Excellence in Nursing Award.",
  },
  {
    id: "ST-004",
    name: "Dr. Michael Chen",
    role: "Pediatrician",
    department: "Pediatrics",
    status: "active",
    email: "m.chen@viruj.health",
    phone: "+1 (555) 012-3459",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
    joined: "2023-05-01",
    patients: 156,
    rating: 4.7,
    schedule: "Mon - Thu, 10:00 - 18:00",
    specialization: ["Neonatal Care", "Developmental Pediatrics"],
    education: "Harvard Medical School",
    experience: "6 Years",
    bio: "Passionate about early childhood development and preventive care. Known for a gentle approach with young patients.",
  },
];

export function Staff() {
  const [selectedStaff, setSelectedStaff] = useState<
    (typeof STAFF_MEMBERS)[0] | null
  >(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDept, setFilterDept] = useState("All");

  const filteredStaff = STAFF_MEMBERS.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept =
      filterDept === "All" || member.department === filterDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl border border-outline-variant/20">
            <Users className="text-primary" size={18} />
            <span className="text-sm font-bold text-on-surface">
              124{" "}
              <span className="text-on-surface-variant font-medium">
                Total Staff
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl border border-outline-variant/20">
            <Activity className="text-secondary" size={18} />
            <span className="text-sm font-bold text-on-surface">
              82{" "}
              <span className="text-on-surface-variant font-medium">
                On Duty
              </span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              size={16}
            />
            <input
              className="pl-10 pr-4 py-2 bg-surface-container-low rounded-xl border border-outline-variant/20 focus:ring-2 focus:ring-primary/20 text-sm w-64"
              placeholder="Search by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2 bg-surface-container-low rounded-xl border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
            <Filter size={18} />
          </button>
          <button className="bg-primary text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md hover:opacity-90 transition-opacity">
            <UserPlus size={18} />
            Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Staff Grid */}
        <div
          className={cn(
            "space-y-4",
            selectedStaff ? "lg:col-span-8" : "lg:col-span-12",
          )}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredStaff.map((member) => (
              <motion.div
                key={member.id}
                layoutId={member.id}
                onClick={() => setSelectedStaff(member)}
                className={cn(
                  "p-5 rounded-2xl border transition-all cursor-pointer group",
                  selectedStaff?.id === member.id
                    ? "bg-primary-container border-primary ring-2 ring-primary/20"
                    : "bg-surface-container-low border-outline-variant/20 hover:border-primary/40 hover:shadow-lg",
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="relative">
                    <img
                      className="w-14 h-14 rounded-xl object-cover border-2 border-white shadow-sm"
                      src={member.image}
                      alt={member.name}
                    />
                    <div
                      className={cn(
                        "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white",
                        member.status === "active"
                          ? "bg-secondary"
                          : "bg-error",
                      )}
                    />
                  </div>
                  <button className="p-1 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
                    <MoreVertical size={18} />
                  </button>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-on-surface headline">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-primary uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Briefcase className="text-on-surface-variant" size={14} />
                    <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                      {member.department}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="text-secondary" size={14} />
                    <span className="text-xs font-bold text-on-surface">
                      {member.rating}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Staff Detail Panel */}
        <AnimatePresence>
          {selectedStaff && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="bg-surface-container-low rounded-3xl border border-outline-variant/20 overflow-hidden shadow-xl">
                <div className="h-32 bg-gradient-to-r from-primary to-primary-container relative">
                  <button
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
                    onClick={() => setSelectedStaff(null)}
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="px-6 pb-6">
                  <div className="relative -mt-12 mb-4">
                    <img
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-surface shadow-lg"
                      src={selectedStaff.image}
                      alt={selectedStaff.name}
                    />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-on-surface headline">
                      {selectedStaff.name}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-primary uppercase tracking-widest">
                        {selectedStaff.role}
                      </span>
                      <span className="w-1 h-1 bg-outline-variant rounded-full" />
                      <span className="text-sm font-medium text-on-surface-variant">
                        {selectedStaff.id}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <button className="flex items-center justify-center gap-2 py-2 bg-surface-container-high rounded-xl text-sm font-bold text-on-surface hover:bg-surface-container-highest transition-colors">
                      <Mail size={16} />
                      Email
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2 bg-surface-container-high rounded-xl text-sm font-bold text-on-surface hover:bg-surface-container-highest transition-colors">
                      <Phone size={16} />
                      Call
                    </button>
                  </div>

                  <div className="mt-8 space-y-6">
                    <section className="space-y-3">
                      <h4 className="text-[11px] font-semi-bold text-on-surface-variant uppercase tracking-[0.2em]">
                        Professional Bio
                      </h4>
                      <p className="text-sm leading-relaxed text-on-surface-variant">
                        {selectedStaff.bio}
                      </p>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[11px] font-semi-bold text-on-surface-variant uppercase tracking-[0.2em]">
                        Key Statistics
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
                          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                            Patients
                          </p>
                          <p className="text-lg font-bold text-on-surface">
                            {selectedStaff.patients}
                          </p>
                        </div>
                        <div className="p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
                          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                            Experience
                          </p>
                          <p className="text-lg font-bold text-on-surface">
                            {selectedStaff.experience}
                          </p>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[11px] font-semi-bold text-on-surface-variant uppercase tracking-[0.2em]">
                        Specializations
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedStaff.specialization.map((spec, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-secondary-container/30 text-secondary text-[11px] font-bold rounded-full border border-secondary/20"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[11px] font-semi-bold text-on-surface-variant uppercase tracking-[0.2em]">
                        Schedule
                      </h4>
                      <div className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
                        <Clock className="text-primary" size={18} />
                        <span className="text-sm font-bold text-on-surface">
                          {selectedStaff.schedule}
                        </span>
                      </div>
                    </section>
                  </div>

                  <button className="w-full mt-8 bg-on-surface text-surface font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                    <FileText size={18} />
                    View Full Dossier
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function X({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
