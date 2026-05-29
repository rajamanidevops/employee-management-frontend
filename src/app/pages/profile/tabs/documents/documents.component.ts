import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../../services/profile.service';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit {

  @Input() email!: string;

  editMode = false;

  documents: any = {
    aadhaar: '',
    pan: '',
    resume: '',
    offerLetter: '',
    experienceLetter: ''
  };

  constructor(private service: ProfileService) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments() {
    this.service.getDocuments(this.email).subscribe({
      next: (data:any) => {
        this.documents = data || this.documents;
      },
      error: () => console.log("No documents found")
    });
  }

  edit() {
    this.editMode = true;
  }

  cancel() {
    this.editMode = false;
    this.loadDocuments();
  }

  onFileSelected(event: any, field: string) {

    const file = event.target.files[0];

    if (file) {
      this.documents[field] = file.name;
    }

  }

  submit() {

    if (this.documents.id) {

      this.service.updateDocuments(this.email, this.documents)
      .subscribe(() => {
        alert("Documents updated successfully");
        this.editMode = false;
      });

    } else {

      this.service.createDocuments(this.email, this.documents)
      .subscribe(() => {
        alert("Documents saved successfully");
        this.editMode = false;
      });

    }

  }

}