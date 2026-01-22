import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../services/doctor.service';
import { PatientService } from '../../services/patient.service';
import { AppointmentService } from '../../services/appointment.service';
import { Doctor } from '../../models/doctor.model';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.css']
})
export class AppointmentFormComponent implements OnInit {
  doctors: Doctor[] = [];
  patients: Patient[] = [];
  
  patientType: 'registered' | 'new' = 'registered';
  
  formData = {
    patientId: '',
    patientName: '',
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    notes: ''
  };

  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private doctorService: DoctorService,
    private patientService: PatientService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.doctorService.getDoctors().subscribe(doctors => {
      this.doctors = doctors;
    });

    this.patientService.getPatients().subscribe(patients => {
      this.patients = patients;
    });
  }

  submitForm(): void {
    this.successMessage = '';
    this.errorMessage = '';

    // Validation
    if (this.patientType === 'registered' && !this.formData.patientId) {
      this.errorMessage = 'Please select a patient.';
      return;
    }
    
    if (this.patientType === 'new' && !this.formData.patientName.trim()) {
      this.errorMessage = 'Please enter patient name.';
      return;
    }
    
    if (!this.formData.doctorId) {
      this.errorMessage = 'Please select a doctor.';
      return;
    }
    if (!this.formData.appointmentDate) {
      this.errorMessage = 'Please select an appointment date.';
      return;
    }
    if (!this.formData.appointmentTime) {
      this.errorMessage = 'Please select an appointment time.';
      return;
    }
    if (!this.formData.reason.trim()) {
      this.errorMessage = 'Please provide the reason for the appointment.';
      return;
    }

    // For new patients, create a temporary ID based on current timestamp
    const patientId = this.patientType === 'registered' 
      ? parseInt(this.formData.patientId)
      : Math.floor(Date.now() / 1000);

    const appointment = {
      id: 0,
      patientId: patientId,
      doctorId: parseInt(this.formData.doctorId),
      appointmentDate: this.formData.appointmentDate,
      appointmentTime: this.formData.appointmentTime,
      reason: this.formData.reason,
      status: 'Scheduled' as const,
      notes: this.formData.notes
    };

    this.appointmentService.addAppointment(appointment).subscribe(
      () => {
        this.successMessage = 'Appointment booked successfully!';
        this.resetForm();
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error => {
        this.errorMessage = 'Failed to book appointment. Please try again.';
      }
    );
  }

  resetForm(): void {
    this.formData = {
      patientId: '',
      patientName: '',
      doctorId: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      notes: ''
    };
  }

  getMinDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
}
