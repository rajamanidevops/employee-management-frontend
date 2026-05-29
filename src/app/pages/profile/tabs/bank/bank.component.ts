import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bank.component.html',
  styleUrls: ['./bank.component.css']
})
export class BankComponent implements OnInit {

  @Input() email!: string;

  bank: any = {};

  editMode = false;

  constructor(private readonly service: ProfileService) {}

  ngOnInit(): void {
    if (this.email) {
      this.loadBank();
    }
  }

  // ===== LOAD BANK DETAILS =====
  loadBank() {
    this.service.getBank(this.email).subscribe({
      next: data => this.bank = data || {},
      error: () => this.bank = {}
    });
  }

  // ===== ENABLE EDIT =====
  enableEdit() {
    this.editMode = true;
  }

  // ===== SAVE =====
  save() {

    if (this.bank.id) {

      // UPDATE
      this.service.updateBank(this.email, this.bank).subscribe(() => {
        alert("Bank details updated");
        this.editMode = false;
        this.loadBank();
      });

    } else {

      // CREATE
      this.service.createBank(this.email, this.bank).subscribe(() => {
        alert("Bank details saved");
        this.editMode = false;
        this.loadBank();
      });

    }

  }

}