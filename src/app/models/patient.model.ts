export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  medicalHistory: string;
}

export class PatientClass implements Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  medicalHistory: string;

  constructor(
    id: number,
    name: string,
    email: string,
    phone: string,
    dateOfBirth: string,
    gender: string,
    bloodGroup: string,
    medicalHistory: string
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.dateOfBirth = dateOfBirth;
    this.gender = gender;
    this.bloodGroup = bloodGroup;
    this.medicalHistory = medicalHistory;
  }
}
