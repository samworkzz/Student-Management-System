import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StudentService {

  apiUrl = 'http://localhost:5011/api';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, { email, password });
  }

  register(email: string, password: string) {
    return this.http.post(`${this.apiUrl}/auth/register`, { email, password });
  }

  getHeaders() {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` }};
  }

  getStudents() {
    return this.http.get<any[]>(`${this.apiUrl}/students`, this.getHeaders());
  }

  addStudent(student: any) {
    return this.http.post(`${this.apiUrl}/students`, student, this.getHeaders());
  }

  updateStudent(student: any) {
    return this.http.put(`${this.apiUrl}/students/${student.id}`, student, this.getHeaders());
  }

  deleteStudent(id: number) {
    return this.http.delete(`${this.apiUrl}/students/${id}`, this.getHeaders());
  }
}
