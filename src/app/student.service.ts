import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Student } from './student/_model/student.model';



@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http:HttpClient) 
  { 

  }

  getAllStudent()
  {
    return this.http.get<Student[]>('https://localhost:7104/api/Student');
  }

  insertStudent(student: Student) {
  return this.http.post(
    'https://localhost:7104/api/Student',
    null,
    {
      params: {
        sid: student.sid,
        sname: student.sname,
        course: student.course,
        fees: student.fees,
        mobile: student.mobile
      },
      responseType: 'text'
    }
  );
}

updateStudent(student: Student) {
  return this.http.put(
    'https://localhost:7104/api/Student',
    null,
    {
      params: {
        sid: student.sid,
        sname: student.sname,
        course: student.course,
        fees: student.fees,
        mobile: student.mobile
      },
      responseType: 'text'
    }
  );
}

deleteStudent(sid: number) {
  return this.http.delete(
    `https://localhost:7104/api/Student/${sid}`,
    {
      responseType: 'text'
    }
  );
}

getStudentById(sid: number) {
  return this.http.get<Student[]>(
    `https://localhost:7104/api/Student/${sid}`
  );
}

}
