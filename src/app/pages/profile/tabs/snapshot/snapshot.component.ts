import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-snapshot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './snapshot.component.html',
  styleUrls: ['./snapshot.component.css']
})
export class SnapshotComponent {

  @Input() email!: string;
  @Input() snapshot: any = {};

  editMode = false;

  constructor(private profileService: ProfileService) {}

  enableEdit() {
    this.editMode = true;
  }

  saveSnapshot() {
    this.profileService.updateSnapshot(this.email, this.snapshot)
      .subscribe(() => {
        alert("Snapshot updated successfully");
        this.editMode = false;
      });
  }

}