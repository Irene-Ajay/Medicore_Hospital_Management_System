export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  availability: string[];
  bio: string;
  consultationFee: number;
}

export class DoctorClass implements Doctor {
  id: number;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  availability: string[];
  bio: string;
  consultationFee: number;

  constructor(
    id: number,
    name: string,
    specialization: string,
    email: string,
    phone: string,
    availability: string[],
    bio: string,
    consultationFee: number
  ) {
    this.id = id;
    this.name = name;
    this.specialization = specialization;
    this.email = email;
    this.phone = phone;
    this.availability = availability;
    this.bio = bio;
    this.consultationFee = consultationFee;
  }
}
