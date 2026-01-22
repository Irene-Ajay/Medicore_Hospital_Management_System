import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { AppointmentService } from '../../services/appointment.service';
import { DoctorService } from '../../services/doctor.service';
import { Patient } from '../../models/patient.model';
import { Appointment } from '../../models/appointment.model';
import { Doctor } from '../../models/doctor.model';

interface AppointmentWithDetails {
  appointment: Appointment;
  patient: Patient | undefined;
  doctor: Doctor | undefined;
}

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {
  patients: Patient[] = [];
  selectedPatient: Patient | null = null;
  appointments: AppointmentWithDetails[] = [];
  upcomingAppointments: AppointmentWithDetails[] = [];
  completedAppointments: AppointmentWithDetails[] = [];

  doctors: Doctor[] = [];

  constructor(
    private patientService: PatientService,
    private appointmentService: AppointmentService,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.loadPatients();
    this.loadDoctors();
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe(patients => {
      this.patients = patients;
      if (this.patients.length > 0) {
        this.selectPatient(this.patients[0]);
      }
    });
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe(doctors => {
      this.doctors = doctors;
    });
  }

  selectPatient(patient: Patient): void {
    this.selectedPatient = patient;
    this.loadPatientAppointments();
  }

  loadPatientAppointments(): void {
    if (!this.selectedPatient) return;

    this.appointmentService.getAppointmentsByPatient(this.selectedPatient.id).subscribe(
      appointments => {
        this.appointments = appointments.map(apt => ({
          appointment: apt,
          patient: this.selectedPatient || undefined,
          doctor: this.doctors.find(d => d.id === apt.doctorId)
        }));

        this.categorizeAppointments();
      }
    );
  }

  categorizeAppointments(): void {
    const today = new Date().toISOString().split('T')[0];
    
    this.upcomingAppointments = this.appointments.filter(
      item => item.appointment.status === 'Scheduled' && item.appointment.appointmentDate >= today
    );

    this.completedAppointments = this.appointments.filter(
      item => item.appointment.status === 'Completed' || item.appointment.appointmentDate < today
    );
  }

  cancelAppointment(appointmentId: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.cancelAppointment(appointmentId);
      this.loadPatientAppointments();
    }
  }

  getDoctorName(doctorId: number): string {
    return this.doctors.find(d => d.id === doctorId)?.name || 'Unknown Doctor';
  }
}
