import { Patient, Appointment } from './types';

export const PATIENTS: Patient[] = [
  {
    id: 'VH-2024-9912',
    name: 'Eleanor Harris',
    age: 64,
    gender: 'Female',
    bloodGroup: 'O Positive',
    email: 'e.harris@email.com',
    phone: '+1 (555) 902-1244',
    status: 'Critical',
    lastVisit: '2024-03-15',
    conditions: [
      { id: '1', name: 'Hypertension', date: '2018-10-12', notes: 'Managing with Lisinopril 20mg daily.', type: 'cardio' },
      { id: '2', name: 'Mild Asthma', date: '2020-05-20', notes: 'Exercise-induced. Occasional use of Salbutamol inhaler.', type: 'respiratory' }
    ],
    timeline: [
      { id: 't1', date: 'APR 12, 2024', title: 'Cardiology Consultation', description: 'Follow-up on hypertension management.', type: 'upcoming', doctor: 'Dr. Robert Vance', location: 'Room 402' },
      { id: 't2', date: 'MAR 05, 2024', title: 'Routine Blood Panel', description: 'Results: Normal', type: 'past', doctor: 'Laboratory A', location: 'Main Lab' },
      { id: 't3', date: 'JAN 18, 2024', title: 'Annual Physical', description: 'General checkup.', type: 'past', doctor: 'Dr. Sarah Chen', location: 'Primary Care' }
    ],
    vitals: { bpm: 72, bp: '128/84', spo2: 98 },
    insurance: { provider: 'Blue Cross Shield', policyNumber: 'BC-449102-1', status: 'Active' }
  },
  {
    id: 'VH-2024-8842',
    name: 'Marcus Thompson',
    age: 45,
    gender: 'Male',
    bloodGroup: 'A Positive',
    email: 'm.thompson@email.com',
    phone: '+1 (555) 123-4567',
    status: 'Stable',
    lastVisit: '2024-03-10',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    conditions: [],
    timeline: [],
    vitals: { bpm: 68, bp: '120/80', spo2: 99 },
    insurance: { provider: 'Aetna', policyNumber: 'AE-9921-00', status: 'Active' }
  },
  {
    id: 'VH-2024-7721',
    name: 'Julianna Wright',
    age: 29,
    gender: 'Female',
    bloodGroup: 'B Negative',
    email: 'j.wright@email.com',
    phone: '+1 (555) 765-4321',
    status: 'Stable',
    lastVisit: '2024-03-01',
    conditions: [],
    timeline: [],
    vitals: { bpm: 75, bp: '115/75', spo2: 97 },
    insurance: { provider: 'Cigna', policyNumber: 'CI-1122-33', status: 'Active' }
  }
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-78923-B',
    patientId: 'VH-2024-9912',
    patientName: 'Eleanor Pena',
    patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    date: 'Oct 14, 2023',
    time: '09:30 AM',
    status: 'Confirmed',
    doctor: 'Dr. Smith',
    dept: 'Cardiology',
    notes: 'Previous visit on Aug 12 showed early signs of hypertension. Patient reporting recurring headaches and palpitations. Needs ECG review.'
  },
  {
    id: 'APT-78924-C',
    patientId: 'VH-2024-18239',
    patientName: 'Jerome Bell',
    date: 'Oct 14, 2023',
    time: '10:15 AM',
    status: 'Pending',
    doctor: 'Dr. Arnab',
    dept: 'Neurology'
  },
  {
    id: 'APT-78925-D',
    patientId: 'VH-2024-20511',
    patientName: 'Robert Fox',
    patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    date: 'Oct 14, 2023',
    time: '11:00 AM',
    status: 'Checked In',
    doctor: 'Dr. Smith',
    dept: 'Cardiology'
  },
  {
    id: 'APT-78926-E',
    patientId: 'VH-2024-19003',
    patientName: 'Kathryn Murphy',
    patientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    date: 'Oct 14, 2023',
    time: '02:45 PM',
    status: 'Confirmed',
    doctor: 'Dr. Vikram',
    dept: 'Pediatrics'
  }
];
