export type View = 'login' | 'dashboard' | 'patients' | 'appointments' | 'staff' | 'community' | 'analytics' | 'settings';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  email: string;
  phone: string;
  status: 'Critical' | 'Stable' | 'Recovered';
  lastVisit: string;
  conditions: Condition[];
  timeline: TimelineEvent[];
  vitals: Vitals;
  insurance: Insurance;
  avatar?: string;
}

export interface Condition {
  id: string;
  name: string;
  date: string;
  notes: string;
  type: 'cardio' | 'respiratory' | 'general';
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'upcoming' | 'past';
  doctor: string;
  location: string;
}

export interface Vitals {
  bpm: number;
  bp: string;
  spo2: number;
}

export interface Insurance {
  provider: string;
  policyNumber: string;
  status: 'Active' | 'Inactive';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar?: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Checked In' | 'Completed' | 'Cancelled';
  doctor: string;
  dept: string;
  notes?: string;
}
