import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {

  @Input() email!: string;

  historyList: any[] = [];

  editMode = false;

  constructor(private service: ProfileService) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  // ===== LOAD HISTORY =====
  loadHistory() {
    if (!this.email) return;

    this.service.getHistory(this.email).subscribe({
      next: (data: any[]) => {
        this.historyList = data || [];
      },
      error: err => console.error("History load error:", err)
    });
  }

  // ===== ADD ROW =====
  addHistory() {
    this.historyList.push({
      type: '',
      oldValue: '',
      newValue: '',
      requestedBy: '',
      approvedBy: ''
    });
  }

  // ===== EDIT =====
  edit() {
    this.editMode = true;
  }

  // ===== SUBMIT =====
  submit() {

    let completed = 0;
    const total = this.historyList.length;

    if (total === 0) {
      this.editMode = false;
      return;
    }

    this.historyList.forEach(history => {

      if (history.id) {

        this.service.updateHistory(history.id, history).subscribe(() => {
          completed++;
          if (completed === total) this.afterSave();
        });

      } else {

        this.service.addHistory(this.email, history).subscribe(() => {
          completed++;
          if (completed === total) this.afterSave();
        });

      }

    });

  }

  // ===== AFTER SAVE =====
  afterSave() {
    this.editMode = false;
    this.loadHistory();
    alert("History updated successfully");
  }

  // ===== DELETE =====
  delete(id: number) {

    if (confirm("Delete history record?")) {

      this.service.deleteHistory(id).subscribe(() => {
        this.loadHistory();
      });

    }

  }

}