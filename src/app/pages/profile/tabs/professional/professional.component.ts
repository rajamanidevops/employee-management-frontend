import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-professional',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './professional.component.html',
  styleUrls: ['./professional.component.css']
})
export class ProfessionalComponent implements OnChanges {

  @Input() email!: string;
  

  experiences: any[] = [];
  newExperience: any = this.getEmptyExperience();

  editMode = false;
  message = '';

  constructor(private profileService: ProfileService) {}

 ngOnChanges() {
  console.log('EMAIL:', this.email);

  if (this.email) {
    this.loadExperiences();
  }
}

  // ===== LOAD =====
  loadExperiences() {
    this.profileService.getProfessional(this.email).subscribe({
      next: data => this.experiences = data || [],
      error: err => console.error(err)
    });
  }

  // ===== EDIT =====
  enableEdit() {
    this.editMode = true;
    this.message = '';
  }

  // ===== SAVE (NEW FIX) =====
save() {

  // 🔥 AUTO ADD if user forgot to click Add
  if (
    this.newExperience.companyName ||
    this.newExperience.designation
  ) {
    this.experiences.push({ ...this.newExperience });
    this.newExperience = this.getEmptyExperience();
  }

  if (this.experiences.length === 0) {
    this.message = 'No professional details to save';
    return;
  }

  const requests = this.experiences.map(exp =>
    exp.id
      ? this.profileService.updateProfessional(exp.id, exp)
      : this.profileService.addProfessional(this.email, exp)
  );

  forkJoin(requests).subscribe({
    next: () => {
      this.message = 'Professional details saved successfully';
      this.editMode = false;
      this.loadExperiences();
    },
    error: err => console.error(err)
  });
}
  // ===== ADD =====
 addExperience() {
  this.profileService.addProfessional(this.email, this.newExperience).subscribe({
    next: (savedExp) => {

      // 🔥 THIS IS THE MISSING LINE
      this.experiences.push(savedExp);

      this.message = 'Professional details added successfully';
      this.newExperience = this.getEmptyExperience();
    },
    error: err => console.error(err)
  });
}
  // ===== DELETE =====
  deleteExperience(id: number) {
    this.profileService.deleteProfessional(id).subscribe({
      next: () => {
        this.message = 'Professional details deleted successfully';
        this.loadExperiences();
      },
      error: err => console.error(err)
    });
  }

  // ===== HELPER =====
  getEmptyExperience() {
    return {
      fresher: false,
      companyName: '',
      designation: '',
      fromDate: '',
      toDate: '',
      currentlyWorking: false
    };
  }
}