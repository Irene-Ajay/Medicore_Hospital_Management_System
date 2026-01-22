import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentService } from '../../services/appointment.service';
import { DoctorService } from '../../services/doctor.service';
import { PatientService } from '../../services/patient.service';
import { Doctor } from '../../models/doctor.model';
import { Appointment } from '../../models/appointment.model';
import { Patient } from '../../models/patient.model';

interface AppointmentWithDetails {
  appointment: Appointment;
  patient: Patient | undefined;
  doctor: Doctor | undefined;
}

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-dashboard.component.html',
  styleUrls: ['./doctor-dashboard.component.css']
})
export class DoctorDashboardComponent implements OnInit {
  doctors: Doctor[] = [];
  selectedDoctor: Doctor | null = null;
  appointments: AppointmentWithDetails[] = [];
  pendingAppointments: AppointmentWithDetails[] = [];
  completedAppointments: AppointmentWithDetails[] = [];
  
  patients: Patient[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private doctorService: DoctorService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
    this.loadPatients();
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe(doctors => {
      this.doctors = doctors;
      if (this.doctors.length > 0) {
        this.selectDoctor(this.doctors[0]);
      }
    });
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe(patients => {
      this.patients = patients;
    });
  }

  selectDoctor(doctor: Doctor): void {
    this.selectedDoctor = doctor;
    this.loadDoctorAppointments();
  }

  loadDoctorAppointments(): void {
    if (!this.selectedDoctor) return;

    this.appointmentService.getAppointmentsByDoctor(this.selectedDoctor.id).subscribe(
      appointments => {
        this.appointments = appointments.map(apt => ({
          appointment: apt,
          patient: this.patients.find(p => p.id === apt.patientId),
          doctor: this.selectedDoctor || undefined
        }));

        this.categorizeAppointments();
      }
    );
  }

  categorizeAppointments(): void {
    this.pendingAppointments = this.appointments.filter(
      item => item.appointment.status === 'Scheduled'
    );

    this.completedAppointments = this.appointments.filter(
      item => item.appointment.status === 'Completed' || item.appointment.status === 'Cancelled'
    );
  }

  approveAppointment(appointmentId: number): void {
    this.appointmentService.approveAppointment(appointmentId);
    this.loadDoctorAppointments();
  }

  cancelAppointment(appointmentId: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.cancelAppointment(appointmentId);
      this.loadDoctorAppointments();
    }
  }

  getPatientName(patientId: number): string {
    return this.patients.find(p => p.id === patientId)?.name || 'Unknown Patient';
  }

  getTotalAppointments(): number {
    return this.appointments.length;
  }

  getPendingCount(): number {
    return this.pendingAppointments.length;
  }

  getCompletedCount(): number {
    return this.completedAppointments.length;
  }
}
