import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private api = 'http://localhost:8080/api/profile';

  constructor(private http: HttpClient) {}

  // ✅ Get profile details
  getProfile(email: string): Observable<any> {
    return this.http.get(`${this.api}/${email}`);
  }

  // ✅ Update profile details
  updateProfile(email: string, data: any): Observable<any> {
    return this.http.put(`${this.api}/${email}`, data);
  }

  // ✅ Upload profile image (matches your controller)
  uploadPhoto(email: string, file: File, responseType: 'json' | 'text' = 'json'): Observable<any> {
  const formData = new FormData();
  formData.append('image', file);

  return this.http.post(
    `${this.api}/${email}/image`,
    formData,
    { responseType } as any // responseType can be 'text' to avoid JSON parsing error
  );
}


  // ✅ Delete profile image
deletePhoto(email: string) {
  return this.http.delete(
    `${this.api}/${email}/image`,
    { responseType: 'text' } // ✅ MUST
  );
}


}
