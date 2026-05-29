import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Holiday {
  id?: number;
  holidayDate: string;       // yyyy-MM-dd
  name: string;        // Holiday name
}

@Injectable({
  providedIn: 'root'
})
export class HolidayService {

  private baseUrl = 'http://localhost:8081/api/holidays';

  constructor(private http: HttpClient) {}

  /* GET → All holidays (for calendar hover tooltip) */
  getAllHolidays(): Observable<Holiday[]> {
    return this.http.get<Holiday[]>(this.baseUrl);
  }

  /* POST → Add holiday */
  addHoliday(holiday: Holiday): Observable<Holiday> {
    return this.http.post<Holiday>(this.baseUrl, holiday);
  }

  /* GET → Check if date is holiday */
  isHoliday(date: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/check`, {
      params: { date }
    });
  }
}