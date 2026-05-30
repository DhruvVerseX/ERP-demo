import React from "react";
import {
  LayoutDashboard,
  Calendar,
  Users,
  BadgeCheck,
  MessageSquare,
  BarChart3,
  Settings,
  PlusCircle,
  HelpCircle,
  LogOut,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { View } from "../types";

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout?: () => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({
  currentView,
  onViewChange,
  onLogout,
  isCollapsed,
  onToggle,
}: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "patients", label: "Patients", icon: Users },
    { id: "staff", label: "Staff", icon: BadgeCheck },
    { id: "community", label: "Community", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "h-screen fixed left-0 top-0 z-40 bg-slate-100 flex flex-col p-4 space-y-2 border-r border-slate-200 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64",
      )}
    >
      <div
        className={cn(
          "mb-8 flex items-center gap-3 relative",
          isCollapsed ? "px-0 justify-center" : "px-4",
        )}
      >
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shrink-0">
          <Stethoscope size={24} />
        </div>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="overflow-hidden whitespace-nowrap"
          >
            <h1 className="text-lg font-semi-bold text-blue-900 leading-tight">
              Viruj Health
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
              Clinical ERP
            </p>
          </motion.div>
        )}

        <button
          onClick={onToggle}
          className={cn(
            "absolute -right-7 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-primary shadow-sm transition-all",
            isCollapsed && "rotate-180",
          )}
        >
          <ChevronLeft size={14} />
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center rounded-lg transition-all duration-200",
                isCollapsed ? "justify-center p-2" : "gap-3 px-4 py-2",
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-slate-600 hover:bg-slate-200 hover:translate-x-1",
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon size={18} />
              {!isCollapsed && (
                <span className="text-[13px] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-slate-200 space-y-1">
        <button
          className={cn(
            "w-full flex items-center bg-gradient-to-r from-primary to-primary-container text-white rounded-lg shadow-md hover:scale-[0.98] transition-transform text-sm font-semibold mb-4",
            isCollapsed ? "justify-center p-2" : "gap-3 px-4 py-3",
          )}
        >
          <PlusCircle size={18} />
          {!isCollapsed && (
            <span className="whitespace-nowrap">New Appointment</span>
          )}
        </button>
        <button
          className={cn(
            "w-full flex items-center text-slate-600 hover:bg-slate-200 rounded-lg transition-all",
            isCollapsed ? "justify-center p-2" : "gap-3 px-4 py-2",
          )}
        >
          <HelpCircle size={18} />
          {!isCollapsed && (
            <span className="text-[13px] font-medium whitespace-nowrap">
              Support
            </span>
          )}
        </button>
        <button
          onClick={onLogout}
          className={cn(
            "w-full flex items-center text-error hover:bg-error-container/20 rounded-lg transition-all",
            isCollapsed ? "justify-center p-2" : "gap-3 px-4 py-2",
          )}
        >
          <LogOut size={18} />
          {!isCollapsed && (
            <span className="text-[13px] font-medium whitespace-nowrap">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
