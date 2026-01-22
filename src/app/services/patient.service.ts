import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Patient, PatientClass } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private patients: Patient[] = [
    new PatientClass(
      1,
      'Alice Smith',
      'alice.smith@email.com',
      '+1-555-1001',
      '1990-05-15',
      'Female',
      'O+',
      'History of diabetes'
    ),
    new PatientClass(
      2,
      'Bob Johnson',
      'bob.johnson@email.com',
      '+1-555-1002',
      '1985-08-22',
      'Male',
      'A+',
      'High blood pressure'
    ),
    new PatientClass(
      3,
      'Carol Davis',
      'carol.davis@email.com',
      '+1-555-1003',
      '1995-02-10',
      'Female',
      'B+',
      'Allergic to Penicillin'
    ),
    new PatientClass(
      4,
      'David Miller',
      'david.miller@email.com',
      '+1-555-1004',
      '1988-12-03',
      'Male',
      'O-',
      'None'
    ),
    new PatientClass(
      5,
      'Emma Wilson',
      'emma.wilson@email.com',
      '+1-555-1005',
      '1992-07-18',
      'Female',
      'AB+',
      'Asthma patient'
    )
  ];

  private patientsSubject = new BehaviorSubject<Patient[]>(this.patients);

  constructor() { }

  getPatients(): Observable<Patient[]> {
    return this.patientsSubject.asObservable();
  }

  getPatientById(id: number): Observable<Patient | undefined> {
    return new Observable(observer => {
      const patient = this.patients.find(p => p.id === id);
      observer.next(patient);
      observer.complete();
    });
  }

  addPatient(patient: Patient): Observable<Patient> {
    return new Observable(observer => {
      const newPatient = { ...patient, id: Math.max(...this.patients.map(p => p.id), 0) + 1 };
      this.patients.push(newPatient);
      this.patientsSubject.next(this.patients);
      observer.next(newPatient);
      observer.complete();
    });
  }

  updatePatient(patient: Patient): void {
    const index = this.patients.findIndex(p => p.id === patient.id);
    if (index !== -1) {
      this.patients[index] = patient;
      this.patientsSubject.next(this.patients);
    }
  }

  deletePatient(id: number): void {
    this.patients = this.patients.filter(p => p.id !== id);
    this.patientsSubject.next(this.patients);
  }

  searchPatients(query: string): Observable<Patient[]> {
    return new Observable(observer => {
      const filtered = this.patients.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.email.toLowerCase().includes(query.toLowerCase())
      );
      observer.next(filtered);
      observer.complete();
    });
  }
}
