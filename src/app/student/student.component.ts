import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { Student } from './_model/student.model';


@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent implements OnInit 
{

  student:Student=
  {
    sid:0,
    sname:'',
    course:'',
    fees:0,
    mobile:''

  }
  onSaveStudent(): void {
  this.studentService.insertStudent(this.student).subscribe({
    next: (response) => {
      alert('Student inserted successfully!');
      console.log(response);

      // Refresh student table
      this.studentService.getAllStudent().subscribe({
        next: (response) => {
          this.studentList = response;
        },
        error: (error) => {
          console.log(error);
        }
      });

      // Clear form fields
      this.student = {
        sid: 0,
        sname: '',
        course: '',
        fees: 0,
        mobile: ''
      };
    },
    error: (error) => {
      console.log("Status:", error.status);
      console.log("Error Message:", error.error);
      alert('Failed to insert student');
    }
  });
}

isEditMode:boolean=false;

onUpdateStudent(): void {
  this.studentService.updateStudent(this.student).subscribe({
    next: (response) => {
      alert('Student updated successfully!');

      // Refresh student table
      this.studentService.getAllStudent().subscribe({
        next: (response) => {
          this.studentList = response;
        },
        error: (error) => {
          console.log(error);
        }
      });

    
      // Clear form
      this.student = {
        sid: 0,
        sname: '',
        course: '',
        fees: 0,
        mobile: ''
      };

      // Back to Save mode
      this.isEditMode = false;
    },
    error: (error) => {
      console.log('Status:', error.status);
      console.log('Error Message:', error.error);
      alert('Failed to update student');
    }
  });
}

onDelete(sid: number): void {

  if (confirm('Are you sure you want to delete this student?')) {

    this.studentService.deleteStudent(sid).subscribe({
      next: (response) => {
  alert('Student deleted successfully!');
  console.log(response);

  this.studentService.getAllStudent().subscribe({
    next: (response) => {
      this.studentList = response;
    },
    error: (error) => {
      console.log(error);
    }
  });
},
      error: (error) => {
        console.log('Status:', error.status);
        console.log('Error Message:', error.error);
        alert('Failed to delete student');
      }
    });

  }
}

//CLEAR BUTTON

onClear():void
{
  this.student=
  {
    sid: 0,
        sname: '',
        course: '',
        fees: 0,
        mobile: ''
  };
  this.isEditMode = false;
}

//EDIT BUTTON

onEdit(student:Student):void
{
  this.student={...student};
  this.isEditMode = true;
}
  constructor(private studentService:StudentService)
  {

  }

  studentList:Student[]=[];

  ngOnInit(): void 
  {
    this.studentService.getAllStudent().subscribe({
      next:(Response)=>{
        this.studentList=Response;
        console.log(this.studentList);
      },
      error:(error)=>{console.log(error);}
      
    })
  }

  searchId: number|null = null;

  onSearch(): void {

  if (this.searchId === null || this.searchId <= 0) {
    alert('Please enter a valid Student ID');
    return;
  }

  this.studentService.getStudentById(this.searchId).subscribe({
    next: (response) => {
      this.studentList = response;
    },
    error: (error) => {
      console.log('Status:', error.status);
      console.log('Error Message:', error.error);
      alert('Student not found!');
    }
  });
}

onResetSearch(): void {
  this.searchId = null;

  this.studentService.getAllStudent().subscribe({
    next: (response) => {
      this.studentList = response;
    },
    error: (error) => {
      console.log(error);
    }
  });
}

}
