import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Appointment, AppointmentClass } from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private appointments: Appointment[] = [
    new AppointmentClass(
      1,
      1,
      1,
      '2024-01-25',
      '10:00 AM',
      'Routine checkup',
      'Scheduled',
      'Patient to bring recent medical records'
    ),
    new AppointmentClass(
      2,
      2,
      2,
      '2024-01-26',
      '02:00 PM',
      'Neurological evaluation',
      'Scheduled',
      'Perform MRI if necessary'
    ),
    new AppointmentClass(
      3,
      3,
      3,
      '2024-01-24',
      '03:30 PM',
      'Orthopedic consultation',
      'Completed',
      'Prescribed physical therapy'
    ),
    new AppointmentClass(
      4,
      4,
      5,
      '2024-01-27',
      '09:00 AM',
      'General medical checkup',
      'Scheduled',
      'Fasting required before appointment'
    ),
    new AppointmentClass(
      5,
      5,
      4,
      '2024-01-23',
      '11:00 AM',
      'Skin treatment',
      'Completed',
      'Applied medication as prescribed'
    )
  ];

  private appointmentsSubject = new BehaviorSubject<Appointment[]>(this.appointments);

  constructor() { }

  getAppointments(): Observable<Appointment[]> {
    return this.appointmentsSubject.asObservable();
  }

  getAppointmentById(id: number): Observable<Appointment | undefined> {
    return new Observable(observer => {
      const appointment = this.appointments.find(a => a.id === id);
      observer.next(appointment);
      observer.complete();
    });
  }

  getAppointmentsByPatient(patientId: number): Observable<Appointment[]> {
    return new Observable(observer => {
      const filtered = this.appointments.filter(a => a.patientId === patientId);
      observer.next(filtered);
      observer.complete();
    });
  }

  getAppointmentsByDoctor(doctorId: number): Observable<Appointment[]> {
    return new Observable(observer => {
      const filtered = this.appointments.filter(a => a.doctorId === doctorId);
      observer.next(filtered);
      observer.complete();
    });
  }

  addAppointment(appointment: Appointment): Observable<Appointment> {
    return new Observable(observer => {
      const newAppointment = { 
        ...appointment, 
        id: Math.max(...this.appointments.map(a => a.id), 0) + 1 
      };
      this.appointments.push(newAppointment);
      this.appointmentsSubject.next(this.appointments);
      observer.next(newAppointment);
      observer.complete();
    });
  }

  updateAppointment(appointment: Appointment): void {
    const index = this.appointments.findIndex(a => a.id === appointment.id);
    if (index !== -1) {
      this.appointments[index] = appointment;
      this.appointmentsSubject.next(this.appointments);
    }
  }

  deleteAppointment(id: number): void {
    this.appointments = this.appointments.filter(a => a.id !== id);
    this.appointmentsSubject.next(this.appointments);
  }

  approveAppointment(id: number): void {
    const appointment = this.appointments.find(a => a.id === id);
    if (appointment) {
      appointment.status = 'Completed';
      this.updateAppointment(appointment);
    }
  }

  cancelAppointment(id: number): void {
    const appointment = this.appointments.find(a => a.id === id);
    if (appointment) {
      appointment.status = 'Cancelled';
      this.updateAppointment(appointment);
    }
  }
}
