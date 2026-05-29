import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal.component.html',
  styleUrls: ['./personal.component.css']
})
export class PersonalComponent implements OnInit {

  @Input() email!: string;
  personal: any = {};

  editMode = false;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    if (this.email) {
      this.loadPersonal();
    }
  }

  // LOAD
  loadPersonal() {
    this.profileService.getPersonal(this.email).subscribe({
      next: data => this.personal = data,
      error: err => console.error(err)
    });
  }

  // EDIT
  enableEdit() {
    this.editMode = true;
  }

  // SAVE
  save() {
    this.profileService.updatePersonal(this.email, this.personal).subscribe({
      next: () => {
        alert("Personal details updated");
        this.editMode = false;
      },
      error: err => console.error(err)
    });
  }

  // COPY ADDRESS
  copyAddress() {
    if (this.personal.sameAsPresent) {
      this.personal.permanentAddress = this.personal.currentAddress;
      this.personal.permanentCountry = this.personal.currentCountry;
      this.personal.permanentState = this.personal.currentState;
      this.personal.permanentCity = this.personal.currentCity;
      this.personal.permanentPin = this.personal.currentPin;
    }
  }

}