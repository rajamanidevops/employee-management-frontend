import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent implements OnInit, OnChanges {

  @Input() email!: string;

  educationList: any[] = [];

  editMode = false;

  constructor(private service: ProfileService) {}

  ngOnInit(): void {}

  // If email comes later from parent component
  ngOnChanges(changes: SimpleChanges) {
    if (changes['email'] && this.email) {
      this.loadEducation();
    }
  }

  // ===== LOAD EDUCATION =====
  loadEducation() {

    if (!this.email) return;

    this.service.getEducation(this.email).subscribe({
      next: (data: any[]) => {
        this.educationList = data || [];
      },
      error: err => console.error("Education load error:", err)
    });

  }

  // ===== ADD NEW ROW =====
  addEducation() {

    this.educationList.push({
      qualification: '',
      degree: '',
      specialization: '',
      institute: '',
      university: '',
      yearOfPassing: '',
      percentageOrCgpa: '',
      highestQualification: false
    });

  }

  // ===== EDIT MODE =====
  edit() {
    this.editMode = true;
  }

  // ===== SUBMIT =====
  submit() {

    let completed = 0;
    const total = this.educationList.length;

    if (total === 0) {
      this.editMode = false;
      return;
    }

    this.educationList.forEach((edu: any) => {

      if (edu.id) {

        // UPDATE
        this.service.updateEducation(edu.id, edu).subscribe({
          next: () => {
            completed++;
            if (completed === total) this.afterSave();
          },
          error: err => console.error(err)
        });

      } else {

        // CREATE
        this.service.createEducation(this.email, edu).subscribe({
          next: () => {
            completed++;
            if (completed === total) this.afterSave();
          },
          error: err => console.error(err)
        });

      }

    });

  }

  // ===== AFTER SAVE =====
  afterSave() {

    this.editMode = false;

    this.loadEducation();

    alert("Education details saved successfully");

  }

  // ===== DELETE =====
  delete(id: number) {

    if (confirm("Delete education record?")) {

      this.service.deleteEducation(id).subscribe(() => {

        this.loadEducation();

      });

    }

  }

}