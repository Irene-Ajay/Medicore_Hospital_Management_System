# API Reference Guide

## Services Overview

All services are located in `src/app/services/` and provide complete CRUD operations with RxJS Observables.

---

## DoctorService

**File**: `src/app/services/doctor.service.ts`

### Methods

#### `getDoctors(): Observable<Doctor[]>`
Returns all doctors in the system.

**Usage**:
```typescript
this.doctorService.getDoctors().subscribe(doctors => {
  this.doctors = doctors;
});
```

**Returns**: Observable array of Doctor objects

---

#### `getDoctorById(id: number): Observable<Doctor | undefined>`
Retrieves a specific doctor by ID.

**Parameters**:
- `id: number` - Doctor ID

**Usage**:
```typescript
this.doctorService.getDoctorById(1).subscribe(doctor => {
  if (doctor) {
    console.log(doctor.name);
  }
});
```

**Returns**: Observable with Doctor or undefined

---

#### `addDoctor(doctor: Doctor): void`
Adds a new doctor to the system.

**Parameters**:
- `doctor: Doctor` - Doctor object to add

**Usage**:
```typescript
const newDoctor = new DoctorClass(
  0, // id will be auto-assigned
  'Dr. Jane Doe',
  'Pediatrics',
  'jane@medicode.com',
  '+1-555-0106',
  ['Monday', 'Tuesday', 'Wednesday'],
  'Specialized in child healthcare',
  95
);
this.doctorService.addDoctor(newDoctor);
```

**Returns**: void

---

#### `updateDoctor(doctor: Doctor): void`
Updates an existing doctor's information.

**Parameters**:
- `doctor: Doctor` - Updated doctor object

**Usage**:
```typescript
doctor.bio = 'Updated bio';
this.doctorService.updateDoctor(doctor);
```

**Returns**: void

---

#### `deleteDoctor(id: number): void`
Removes a doctor from the system.

**Parameters**:
- `id: number` - Doctor ID to delete

**Usage**:
```typescript
this.doctorService.deleteDoctor(1);
```

**Returns**: void

---

#### `getDoctorsBySpecialization(specialization: string): Observable<Doctor[]>`
Filters doctors by their medical specialization.

**Parameters**:
- `specialization: string` - Medical specialty to filter by

**Usage**:
```typescript
this.doctorService.getDoctorsBySpecialization('Cardiology').subscribe(doctors => {
  this.cardiologists = doctors;
});
```

**Returns**: Observable array of matching doctors

---

## PatientService

**File**: `src/app/services/patient.service.ts`

### Methods

#### `getPatients(): Observable<Patient[]>`
Returns all patients in the system.

**Usage**:
```typescript
this.patientService.getPatients().subscribe(patients => {
  this.patients = patients;
});
```

**Returns**: Observable array of Patient objects

---

#### `getPatientById(id: number): Observable<Patient | undefined>`
Retrieves a specific patient by ID.

**Parameters**:
- `id: number` - Patient ID

**Usage**:
```typescript
this.patientService.getPatientById(1).subscribe(patient => {
  if (patient) {
    console.log(patient.name);
  }
});
```

**Returns**: Observable with Patient or undefined

---

#### `addPatient(patient: Patient): Observable<Patient>`
Registers a new patient in the system.

**Parameters**:
- `patient: Patient` - Patient object to register

**Usage**:
```typescript
const newPatient = new PatientClass(
  0, // id will be auto-assigned
  'John Doe',
  'john@email.com',
  '+1-555-2001',
  '1995-03-15',
  'Male',
  'A+',
  'No allergies'
);
this.patientService.addPatient(newPatient).subscribe(createdPatient => {
  console.log('Patient registered with ID:', createdPatient.id);
});
```

**Returns**: Observable with created Patient

---

#### `updatePatient(patient: Patient): void`
Updates an existing patient's information.

**Parameters**:
- `patient: Patient` - Updated patient object

**Usage**:
```typescript
patient.medicalHistory = 'Updated history';
this.patientService.updatePatient(patient);
```

**Returns**: void

---

#### `deletePatient(id: number): void`
Removes a patient from the system.

**Parameters**:
- `id: number` - Patient ID to delete

**Usage**:
```typescript
this.patientService.deletePatient(1);
```

**Returns**: void

---

#### `searchPatients(query: string): Observable<Patient[]>`
Searches patients by name or email.

**Parameters**:
- `query: string` - Search term

**Usage**:
```typescript
this.patientService.searchPatients('John').subscribe(results => {
  this.searchResults = results;
});
```

**Returns**: Observable array of matching patients

---

## AppointmentService

**File**: `src/app/services/appointment.service.ts`

### Methods

#### `getAppointments(): Observable<Appointment[]>`
Returns all appointments in the system.

**Usage**:
```typescript
this.appointmentService.getAppointments().subscribe(appointments => {
  this.appointments = appointments;
});
```

**Returns**: Observable array of Appointment objects

---

#### `getAppointmentById(id: number): Observable<Appointment | undefined>`
Retrieves a specific appointment by ID.

**Parameters**:
- `id: number` - Appointment ID

**Usage**:
```typescript
this.appointmentService.getAppointmentById(1).subscribe(appointment => {
  if (appointment) {
    console.log(appointment.reason);
  }
});
```

**Returns**: Observable with Appointment or undefined

---

#### `getAppointmentsByPatient(patientId: number): Observable<Appointment[]>`
Retrieves all appointments for a specific patient.

**Parameters**:
- `patientId: number` - Patient ID

**Usage**:
```typescript
this.appointmentService.getAppointmentsByPatient(1).subscribe(appointments => {
  this.patientAppointments = appointments;
});
```

**Returns**: Observable array of patient's appointments

---

#### `getAppointmentsByDoctor(doctorId: number): Observable<Appointment[]>`
Retrieves all appointments for a specific doctor.

**Parameters**:
- `doctorId: number` - Doctor ID

**Usage**:
```typescript
this.appointmentService.getAppointmentsByDoctor(1).subscribe(appointments => {
  this.doctorAppointments = appointments;
});
```

**Returns**: Observable array of doctor's appointments

---

#### `addAppointment(appointment: Appointment): Observable<Appointment>`
Books a new appointment.

**Parameters**:
- `appointment: Appointment` - Appointment object to create

**Usage**:
```typescript
const newAppointment = new AppointmentClass(
  0, // id will be auto-assigned
  1, // patientId
  2, // doctorId
  '2024-02-15',
  '14:00',
  'Regular checkup',
  'Scheduled',
  'Patient to bring insurance card'
);
this.appointmentService.addAppointment(newAppointment).subscribe(created => {
  console.log('Appointment created with ID:', created.id);
});
```

**Returns**: Observable with created Appointment

---

#### `updateAppointment(appointment: Appointment): void`
Updates an existing appointment.

**Parameters**:
- `appointment: Appointment` - Updated appointment object

**Usage**:
```typescript
appointment.status = 'Completed';
appointment.notes = 'Prescription issued';
this.appointmentService.updateAppointment(appointment);
```

**Returns**: void

---

#### `deleteAppointment(id: number): void`
Removes an appointment from the system.

**Parameters**:
- `id: number` - Appointment ID to delete

**Usage**:
```typescript
this.appointmentService.deleteAppointment(1);
```

**Returns**: void

---

#### `approveAppointment(id: number): void`
Marks an appointment as completed/approved.

**Parameters**:
- `id: number` - Appointment ID to approve

**Usage**:
```typescript
this.appointmentService.approveAppointment(1);
```

**Returns**: void (updates status to 'Completed')

---

#### `cancelAppointment(id: number): void`
Cancels an appointment.

**Parameters**:
- `id: number` - Appointment ID to cancel

**Usage**:
```typescript
this.appointmentService.cancelAppointment(1);
```

**Returns**: void (updates status to 'Cancelled')

---

## Data Models

### Doctor Interface & Class

```typescript
interface Doctor {
  id: number;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  availability: string[];
  bio: string;
  consultationFee: number;
}

class DoctorClass implements Doctor {
  constructor(
    id: number,
    name: string,
    specialization: string,
    email: string,
    phone: string,
    availability: string[],
    bio: string,
    consultationFee: number
  );
}
```

---

### Patient Interface & Class

```typescript
interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  medicalHistory: string;
}

class PatientClass implements Patient {
  constructor(
    id: number,
    name: string,
    email: string,
    phone: string,
    dateOfBirth: string,
    gender: string,
    bloodGroup: string,
    medicalHistory: string
  );
}
```

---

### Appointment Interface & Class

```typescript
interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;
}

class AppointmentClass implements Appointment {
  constructor(
    id: number,
    patientId: number,
    doctorId: number,
    appointmentDate: string,
    appointmentTime: string,
    reason: string,
    status: 'Scheduled' | 'Completed' | 'Cancelled',
    notes: string
  );
}
```

---

## Usage Examples

### Complete Appointment Booking Flow

```typescript
// 1. Get available doctors
this.doctorService.getDoctors().subscribe(doctors => {
  this.doctors = doctors;
});

// 2. Get available patients
this.patientService.getPatients().subscribe(patients => {
  this.patients = patients;
});

// 3. Create appointment
const appointment = new AppointmentClass(
  0,
  selectedPatient.id,
  selectedDoctor.id,
  selectedDate,
  selectedTime,
  reason,
  'Scheduled',
  notes
);

this.appointmentService.addAppointment(appointment).subscribe(
  (created) => {
    console.log('Appointment booked successfully!');
  },
  (error) => {
    console.error('Error booking appointment:', error);
  }
);
```

### Patient Dashboard Example

```typescript
// 1. Select patient
const patient = this.selectedPatient;

// 2. Get patient's appointments
this.appointmentService.getAppointmentsByPatient(patient.id).subscribe(appointments => {
  // 3. Filter by status
  this.upcoming = appointments.filter(a => a.status === 'Scheduled');
  this.completed = appointments.filter(a => a.status !== 'Scheduled');
  
  // 4. Get doctor details for each appointment
  this.upcoming.forEach(apt => {
    this.doctorService.getDoctorById(apt.doctorId).subscribe(doctor => {
      // Display appointment with doctor details
    });
  });
});
```

### Doctor Dashboard Example

```typescript
// 1. Select doctor
const doctor = this.selectedDoctor;

// 2. Get doctor's appointments
this.appointmentService.getAppointmentsByDoctor(doctor.id).subscribe(appointments => {
  // 3. Separate by status
  this.pending = appointments.filter(a => a.status === 'Scheduled');
  this.completed = appointments.filter(a => a.status !== 'Scheduled');
  
  // 4. Get patient details for each appointment
  this.pending.forEach(apt => {
    this.patientService.getPatientById(apt.patientId).subscribe(patient => {
      // Display appointment with patient details
    });
  });
});

// 5. Approve appointment
approveAppointment(appointmentId: number) {
  this.appointmentService.approveAppointment(appointmentId);
  this.loadAppointments(); // Refresh
}
```

---

## Error Handling

All services are designed for reliability:

```typescript
this.appointmentService.addAppointment(appointment).subscribe(
  (success) => {
    // Handle success
    console.log('Success!');
  },
  (error) => {
    // Handle error
    console.error('Error occurred:', error);
  },
  () => {
    // Handle completion
    console.log('Operation complete');
  }
);
```

---

## Best Practices

1. **Always subscribe to Observables**
   ```typescript
   this.service.getData().subscribe(data => {
     this.data = data;
   });
   ```

2. **Unsubscribe to prevent memory leaks** (optional with standalone components):
   ```typescript
   private subscription: Subscription;
   
   ngOnInit() {
     this.subscription = this.service.getData().subscribe(...);
   }
   
   ngOnDestroy() {
     this.subscription.unsubscribe();
   }
   ```

3. **Use async pipe for direct template binding**:
   ```html
   <div *ngIf="(service.getDoctors() | async) as doctors">
     <!-- Use doctors -->
   </div>
   ```

4. **Handle errors properly**:
   ```typescript
   this.service.getData().subscribe(
     data => { /* success */ },
     error => { this.error = error.message; }
   );
   ```

---

## Mock Data Reference

### Available Specializations
- Cardiology
- Neurology
- Orthopedics
- Dermatology
- General Medicine

### Blood Groups
- O+, O-, A+, A-, B+, B-, AB+, AB-

### Appointment Statuses
- Scheduled
- Completed
- Cancelled

### Availability Days
- Monday through Saturday

---

**For more information, refer to the complete documentation files.**
