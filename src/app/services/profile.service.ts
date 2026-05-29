import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private api = 'http://localhost:8081/api/profile';

  constructor(private http: HttpClient) {}

  // ================= FULL PROFILE =================
  getFullProfile(email: string): Observable<any> {
    return this.http.get(`${this.api}/full/${encodeURIComponent(email)}`);
  }

  // ================= HEADER PROFILE =================
  getProfile(email: string): Observable<any> {
    return this.http.get(`${this.api}/${encodeURIComponent(email)}`);
  }

  updateProfile(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/${encodeURIComponent(email)}`, data);
  }

  // ================= PHOTO =================
  uploadPhoto(email: string, file: File): Observable<any> {

    const formData = new FormData();
    formData.append('image', file);

    return this.http.post(`${this.api}/${encodeURIComponent(email)}/image`, formData);
  }

  deletePhoto(email: string): Observable<any> {
    return this.http.delete(`${this.api}/${encodeURIComponent(email)}/image`);
  }

  // ================= SNAPSHOT =================
  getSnapshot(email: string): Observable<any> {
    return this.http.get(`${this.api}/snapshot/${encodeURIComponent(email)}`);
  }

  updateSnapshot(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/snapshot/${encodeURIComponent(email)}`, data);
  }

  // ================= PERSONAL =================
  getPersonal(email: string): Observable<any> {
    return this.http.get(`${this.api}/personal/${encodeURIComponent(email)}`);
  }

  updatePersonal(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/personal/${encodeURIComponent(email)}`, data);
  }

  // ================= FAMILY =================
  getFamily(email: string): Observable<any> {
    return this.http.get(`${this.api}/family/${encodeURIComponent(email)}`);
  }

  updateFamily(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/family/${encodeURIComponent(email)}`, data);
  }

  // ================= PROFESSIONAL =================
 getProfessional(email: string) {
  return this.http.get<any[]>(`http://localhost:8081/api/profile/professional/${email}`);
}

addProfessional(email: string, data: any) {
  return this.http.post(`http://localhost:8081/api/profile/professional/${email}`, data);
}

updateProfessional(id: number, data: any) {
  return this.http.put(`http://localhost:8081/api/profile/professional/${id}`, data);
}

deleteProfessional(id: number) {
  return this.http.delete(`http://localhost:8081/api/profile/professional/${id}`);
}
  // ================= EDUCATION =================
  getEducation(email: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/education/${email}`);
  }

  createEducation(email: string, data: any): Observable<any> {
    return this.http.post<any>(`${this.api}/education/${email}`, data);
  }

  updateEducation(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.api}/education/${id}`, data);
  }

  deleteEducation(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api}/education/${id}`);
  }

  // ================= BANK =================
  getBank(email: string): Observable<any> {
    return this.http.get(`${this.api}/bank/${email}`);
  }

  createBank(email: string, data: any): Observable<any> {
    return this.http.post(`${this.api}/bank/${email}`, data);
  }

  updateBank(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/bank/${email}`, data);
  }

  deleteBank(email: string): Observable<any> {
    return this.http.delete(`${this.api}/bank/${email}`);
  }

  // ================= DOCUMENTS =================
  getDocuments(email: string): Observable<any> {
    return this.http.get(`${this.api}/documents/${email}`);
  }

  createDocuments(email: string, data: any): Observable<any> {
    return this.http.post(`${this.api}/documents/${email}`, data);
  }

  updateDocuments(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/documents/${email}`, data);
  }

  deleteDocuments(email: string): Observable<any> {
    return this.http.delete(`${this.api}/documents/${email}`);
  }

  // ================= HISTORY =================
  getHistory(email: string): Observable<any> {
    return this.http.get(`${this.api}/history/${encodeURIComponent(email)}`);
  }

  addHistory(email: string, data: any): Observable<any> {
    return this.http.post(`${this.api}/history/${encodeURIComponent(email)}`, data);
  }

  updateHistory(id: number, data: any): Observable<any> {
    return this.http.put(`${this.api}/history/${id}`, data);
  }

  deleteHistory(id: number): Observable<any> {
    return this.http.delete(`${this.api}/history/${id}`);
  }

  // ================= COMMON UPDATE =================
  updateSection(section: string, email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/${section}/${encodeURIComponent(email)}`, data);
  }

}