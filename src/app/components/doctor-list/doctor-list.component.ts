import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {
  doctors: Doctor[] = [];
  filteredDoctors: Doctor[] = [];
  specializations: string[] = [];
  selectedSpecialization: string = '';

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.doctorService.getDoctors().subscribe(doctors => {
      this.doctors = doctors;
      this.filteredDoctors = doctors;
      this.extractSpecializations();
    });
  }

  extractSpecializations(): void {
    this.specializations = [...new Set(this.doctors.map(d => d.specialization))];
  }

  filterBySpecialization(): void {
    if (this.selectedSpecialization === '') {
      this.filteredDoctors = this.doctors;
    } else {
      this.filteredDoctors = this.doctors.filter(
        d => d.specialization === this.selectedSpecialization
      );
    }
  }

  clearFilter(): void {
    this.selectedSpecialization = '';
    this.filteredDoctors = this.doctors;
  }
}
