import { Component, ViewChild } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Appointment } from '../../models/appointment';

import { AppointmentForm } from
  '../appointment-form/appointment-form';

import { AppointmentList } from
  '../appointment-list/appointment-list';

import { AppointmentSummary } from
  '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    AppointmentForm,
    AppointmentList,
    AppointmentSummary
  ],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments {

  @ViewChild(AppointmentForm)
  appointmentForm!: AppointmentForm;

  appointments: Appointment[] = [];

  nextId = 1001;

  successMessage = '';

  addAppointment(appointment: Appointment): void {

    appointment.id = 'APT-' + this.nextId;

    this.nextId++;

    this.appointments = [
      ...this.appointments,
      appointment
    ];

    this.successMessage =
      'Appointment booked successfully! ID: ' +
      appointment.id;
  }

  cancelAppointment(id: string): void {

    this.appointments = this.appointments.map(
      appointment =>
        appointment.id === id
          ? { ...appointment, status: 'Cancelled' }
          : appointment
    );

    this.successMessage =
      'Appointment cancelled successfully.';
  }

  clearAppointmentForm(): void {

    this.appointmentForm.resetAppointmentForm();

    this.successMessage = '';
  }

  focusPatientName(): void {

    this.appointmentForm.focusPatientName();
  }

  closeAlert(): void {
    this.successMessage = '';
  }
}
