import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api/generate';

  constructor(private http: HttpClient) {}

  generateStory(prompt: string, language: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/story`, { prompt, language });
  }
}
