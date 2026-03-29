import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Globe, 
  Database, 
  Key, 
  CreditCard, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Save, 
  Trash2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const SETTINGS_TABS = [
  { id: 'profile', label: 'Profile Settings', icon: User, desc: 'Personal information and clinical identity' },
  { id: 'security', label: 'Security & Access', icon: Shield, desc: 'Password, 2FA, and institutional keys' },
  { id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Alerts, reminders, and system updates' },
  { id: 'billing', label: 'Billing & Plans', icon: CreditCard, desc: 'Subscription and institutional billing' },
  { id: 'data', label: 'Data Management', icon: Database, desc: 'Exports, backups, and storage' },
  { id: 'support', label: 'Support & Help', icon: HelpCircle, desc: 'Documentation and direct support' },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 2000);
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Settings Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-surface-container-low rounded-3xl border border-outline-variant/20 p-4">
          <div className="space-y-1">
            {SETTINGS_TABS.map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-start gap-4 px-4 py-4 rounded-2xl text-left transition-all group",
                  activeTab === tab.id 
                    ? "bg-primary text-white shadow-lg" 
                    : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <div className={cn(
                  "p-2 rounded-xl transition-colors",
                  activeTab === tab.id ? "bg-white/20" : "bg-surface-container-highest"
                )}>
                  <tab.icon size={20} />
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-bold">{tab.label}</p>
                  <p className={cn(
                    "text-[10px] font-medium leading-relaxed mt-1",
                    activeTab === tab.id ? "text-white/70" : "text-on-surface-variant"
                  )}>
                    {tab.desc}
                  </p>
                </div>
                <ChevronRight className={cn(
                  "mt-2 transition-transform",
                  activeTab === tab.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100"
                )} size={16} />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-error-container/20 rounded-3xl border border-error/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-error/10 rounded-xl text-error">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-sm font-bold text-error">Danger Zone</h3>
          </div>
          <p className="text-xs text-on-error-container leading-relaxed mb-4">Deleting your account will permanently remove all clinical data and institutional access.</p>
          <button className="w-full py-3 bg-error text-white font-bold rounded-xl text-sm shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <Trash2 size={18} />
            Delete Account
          </button>
        </div>
      </div>

      {/* Settings Content */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <header className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-on-surface headline">Profile Settings</h2>
                  <p className="text-on-surface-variant mt-1">Manage your professional clinical identity</p>
                </div>
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </header>

              <div className="bg-surface-container-low rounded-3xl border border-outline-variant/20 p-8 space-y-8">
                {/* Profile Photo */}
                <div className="flex items-center gap-8">
                  <div className="relative group">
                    <img 
                      className="w-24 h-24 rounded-3xl object-cover border-4 border-surface shadow-lg" 
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop" 
                      alt="Profile" 
                    />
                    <button className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Camera size={24} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-on-surface">Profile Photo</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">Update your photo to help colleagues identify you. <br/>Recommended size: 400x400px.</p>
                    <div className="flex gap-3 pt-2">
                      <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline">Upload New</button>
                      <button className="text-xs font-bold text-error uppercase tracking-widest hover:underline">Remove</button>
                    </div>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Full Name</label>
                    <input className="w-full px-4 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-sm" defaultValue="Dr. Sarah Mitchell" type="text" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Professional Role</label>
                    <input className="w-full px-4 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-sm" defaultValue="Senior Cardiologist" type="text" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Email Address</label>
                    <div className="relative">
                      <input className="w-full pl-4 pr-10 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-sm" defaultValue="s.mitchell@viruj.health" type="email" />
                      <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Phone Number</label>
                    <input className="w-full px-4 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-sm" defaultValue="+1 (555) 012-3456" type="tel" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Professional Bio</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-sm resize-none" 
                    rows={4}
                    defaultValue="Specializing in complex cardiovascular procedures with a focus on minimally invasive techniques. Lead researcher for the HeartSync initiative."
                  />
                </div>

                <div className="pt-4 border-t border-outline-variant/20">
                  <h3 className="text-lg font-bold text-on-surface mb-4">Institutional Verification</h3>
                  <div className="p-4 bg-primary-fixed/20 rounded-2xl border border-primary-fixed flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-xl text-primary">
                        <Shield size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-primary-fixed">Verified Clinician</p>
                        <p className="text-xs text-on-primary-fixed/70">Institutional ID: VIRUJ-ST-001</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
