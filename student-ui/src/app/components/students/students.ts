import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class StudentsComponent implements OnInit {

  students: any[] = [];

  student = {
    id: 0,
    name: '',
    class: '',
    section: ''
  };

  isEdit = false;

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe(res => {
      this.students = res;
    });
  }

  saveStudent() {
    if (this.isEdit) {
      this.studentService.updateStudent(this.student).subscribe(() => {
        this.resetForm();
        this.loadStudents();
      });
    } else {
      this.studentService.addStudent(this.student).subscribe(() => {
        this.resetForm();
        this.loadStudents();
      });
    }
  }

  editStudent(s: any) {
    this.student = { ...s };
    this.isEdit = true;
  }

  deleteStudent(id: number) {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.loadStudents();
    });
  }

  resetForm() {
    this.student = { id: 0, name: '', class: '', section: '' };
    this.isEdit = false;
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}
