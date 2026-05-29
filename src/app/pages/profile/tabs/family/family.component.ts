import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-family',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.css']
})
export class FamilyComponent implements OnInit {

  @Input() email!: string;

  family: any = {};

  editMode = false;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    if (this.email) {
      this.loadFamily();
    }
  }

  // ===== LOAD FAMILY =====
  loadFamily() {
    this.profileService.getFamily(this.email).subscribe({
      next: data => {
        this.family = data || {};
      },
      error: err => console.error(err)
    });
  }

  // ===== ENABLE EDIT =====
  enableEdit() {
    this.editMode = true;
  }

  // ===== SAVE =====
  save() {

    this.profileService.updateFamily(this.email, this.family).subscribe({
      next: () => {
        alert("Family details saved");
        this.editMode = false;
        this.loadFamily();
      },
      error: err => console.error(err)
    });

  }

}