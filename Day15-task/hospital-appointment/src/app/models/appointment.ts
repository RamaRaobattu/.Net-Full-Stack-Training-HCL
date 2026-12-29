export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  department: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'Confirmed' | 'Cancelled';
}
