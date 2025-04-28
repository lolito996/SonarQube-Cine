import { Injectable } from '@nestjs/common';
import { StudentsService } from '../students/students.service';
import { initialData } from './data/seed.data';
import { Student } from 'src/students/entities/student.entity';

@Injectable()
export class SeedService {
  constructor(private readonly studentService:StudentsService){}
  async runSeed() {
    await this.insertNewStudents();
    return 'SEED EXECUTED';
  }
  async insertNewStudents(){
    await this.studentService.deleteAllStudents();
    const students= initialData.students;
    const insertPromsises: Promise<Student | undefined>[] = [];

    students.forEach(student=>{
      insertPromsises.push(this.studentService.create(student));
    });
    await Promise.all(insertPromsises);
    return true;
  }

}
