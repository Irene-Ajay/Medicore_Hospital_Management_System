export interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;
}

export class AppointmentClass implements Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;

  constructor(
    id: number,
    patientId: number,
    doctorId: number,
    appointmentDate: string,
    appointmentTime: string,
    reason: string,
    status: 'Scheduled' | 'Completed' | 'Cancelled',
    notes: string
  ) {
    this.id = id;
    this.patientId = patientId;
    this.doctorId = doctorId;
    this.appointmentDate = appointmentDate;
    this.appointmentTime = appointmentTime;
    this.reason = reason;
    this.status = status;
    this.notes = notes;
  }
}
