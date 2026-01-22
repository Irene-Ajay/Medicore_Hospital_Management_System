import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Doctor, DoctorClass } from '../models/doctor.model';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private doctors: Doctor[] = [
    new DoctorClass(
      1,
      'Dr. John Smith',
      'Cardiology',
      'john.smith@medicode.com',
      '+1-555-0101',
      ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      'Experienced cardiologist with 15 years of practice',
      100
    ),
    new DoctorClass(
      2,
      'Dr. Sarah Johnson',
      'Neurology',
      'sarah.johnson@medicode.com',
      '+1-555-0102',
      ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      'Specialized in neurological disorders and stroke management',
      120
    ),
    new DoctorClass(
      3,
      'Dr. Michael Brown',
      'Orthopedics',
      'michael.brown@medicode.com',
      '+1-555-0103',
      ['Tuesday', 'Thursday', 'Saturday'],
      'Expert in bone and joint disorders',
      110
    ),
    new DoctorClass(
      4,
      'Dr. Emily Wilson',
      'Dermatology',
      'emily.wilson@medicode.com',
      '+1-555-0104',
      ['Monday', 'Tuesday', 'Thursday', 'Friday'],
      'Specializes in skin conditions and treatments',
      90
    ),
    new DoctorClass(
      5,
      'Dr. Robert Davis',
      'General Medicine',
      'robert.davis@medicode.com',
      '+1-555-0105',
      ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'General practitioner with comprehensive medical knowledge',
      80
    )
  ];

  private doctorsSubject = new BehaviorSubject<Doctor[]>(this.doctors);

  constructor() { }

  getDoctors(): Observable<Doctor[]> {
    return this.doctorsSubject.asObservable();
  }

  getDoctorById(id: number): Observable<Doctor | undefined> {
    return new Observable(observer => {
      const doctor = this.doctors.find(d => d.id === id);
      observer.next(doctor);
      observer.complete();
    });
  }

  addDoctor(doctor: Doctor): void {
    const newDoctor = { ...doctor, id: this.doctors.length + 1 };
    this.doctors.push(newDoctor);
    this.doctorsSubject.next(this.doctors);
  }

  updateDoctor(doctor: Doctor): void {
    const index = this.doctors.findIndex(d => d.id === doctor.id);
    if (index !== -1) {
      this.doctors[index] = doctor;
      this.doctorsSubject.next(this.doctors);
    }
  }

  deleteDoctor(id: number): void {
    this.doctors = this.doctors.filter(d => d.id !== id);
    this.doctorsSubject.next(this.doctors);
  }

  getDoctorsBySpecialization(specialization: string): Observable<Doctor[]> {
    return new Observable(observer => {
      const filtered = this.doctors.filter(d => d.specialization === specialization);
      observer.next(filtered);
      observer.complete();
    });
  }
}
