import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked =
    new EventEmitter<Appointment>();

  @ViewChild('appointmentForm')
  form!: NgForm;

  @ViewChild('patientInput')
  patientInput!: ElementRef<HTMLInputElement>;

  departments: string[] = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: Record<string, string[]> = {
    'General Medicine': [
      'Dr. Ravi Kumar',
      'Dr. Anjali Rao'
    ],

    'Cardiology': [
      'Dr. Arjun Reddy',
      'Dr. Priya Sharma'
    ],

    'Dermatology': [
      'Dr. Sneha Reddy',
      'Dr. Kiran Rao'
    ],

    'Orthopedics': [
      'Dr. Vijay Kumar',
      'Dr. Meera Shah'
    ],

    'Neurology': [
      'Dr. Rahul Verma',
      'Dr. Kavya Rani'
    ]
  };

  availableDoctors: string[] = [];

  minDate = this.getToday();

  appointment = this.createEmptyAppointment();

  createEmptyAppointment() {
    return {
      patientName: '',
      email: '',
      phone: '',
      age: null as number | null,
      gender: '',
      department: '',
      doctorName: '',
      date: '',
      time: '',
      reason: '',
      terms: false
    };
  }

  getToday(): string {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      today.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  onDepartmentChange(department: string): void {
    this.availableDoctors =
      this.doctors[department] || [];

    this.appointment.doctorName = '';
  }

  bookAppointment(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    const newAppointment: Appointment = {
      id: '',
      patientName: this.appointment.patientName.trim(),
      email: this.appointment.email,
      phone: this.appointment.phone,
      age: Number(this.appointment.age),
      gender: this.appointment.gender,
      department: this.appointment.department,
      doctorName: this.appointment.doctorName,
      date: this.appointment.date,
      time: this.appointment.time,
      reason: this.appointment.reason.trim(),
      status: 'Confirmed'
    };

    this.appointmentBooked.emit(newAppointment);

    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.appointment = this.createEmptyAppointment();
    this.availableDoctors = [];

    this.form.resetForm(this.appointment);
  }

  focusPatientName(): void {
    this.patientInput.nativeElement.focus();
  }
}
