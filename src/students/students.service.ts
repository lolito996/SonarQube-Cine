import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException, Query } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { DataSource, Repository } from 'typeorm';
import { PaginationDto } from 'src/commons/dto/pagination.dto';
import { isUUID } from 'class-validator';
import { Grade } from './entities/grade.entity';

@Injectable()
export class StudentsService {

  private logger = new Logger('StudentService');
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Grade)
    private readonly gradeRepository: Repository<Grade>,
    private readonly dataSource: DataSource
  ){}

  async create(createStudentDto: CreateStudentDto) {
    try{
      const { grades=[], ...studentDetails} = createStudentDto;

      const student = this.studentRepository.create({
        ...studentDetails,
        grades: grades.map(grade=> this.gradeRepository.create(grade))
      });

      await this.studentRepository.save(student);
      return student
      
    }catch(error){
      this.logger.error(error);
      this.handleExceptions(error);
    }
  }

  async findAll(paginationDto:PaginationDto) {
    try{
      const {limit,offset} = paginationDto;
      const student = await this.studentRepository.find({
        take: limit,
        skip: offset
      });
      return student;
    }catch(error){
      throw new InternalServerErrorException("La volví a embarrar");
    }
  }

  async findOne(term: string) {

    let student:Student | null;

    if(isUUID(term)){

      student=await this.studentRepository.findOneBy({id: term});

    }else{

      const queryBuilder = this.studentRepository.createQueryBuilder('student');
      student =await queryBuilder.where("UPPER(name)=:name or nickname=:nickname ",{
  
        name: term.toUpperCase(),
        nickname: term.toLowerCase()
      })
      .leftJoinAndSelect('student.grades', 'studentGrades')
      .getOne();
    }

      if(!student)
        throw new NotFoundException(`Student with id ${term} not found`);
      return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    const { grades, ...studentDetails} = updateStudentDto;
    const student=await this.studentRepository.preload({
      id: id,
      ...updateStudentDto
    });

    if(!student) throw new NotFoundException(`Student with id ${id} not found`);
      
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if(grades){
        await queryRunner.manager.delete(Grade,{Student:{id}});
        student.grades = grades.map(grade => this.gradeRepository.create(grade));
      }
     

      await queryRunner.manager.save(student);
      await queryRunner.commitTransaction();
      await queryRunner.release();
 
      return await this.findOne(id);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      this.handleExceptions(error);
    }
  }

  async remove(id: string) {

    const student = await this.findOne(id);
    if(!student){
      throw new NotFoundException(`Student with id ${id} not found`);
    }
    await this.studentRepository.remove(student);
  }

  private handleExceptions(error: any){
    if(error.code === "23505")
      throw new BadRequestException(error.detail);

    this.logger.error(error);
    throw new InternalServerErrorException('Unspected error, check your server');
  }

  deleteAllStudents(){
    
    const query= this.studentRepository.createQueryBuilder();
    try {
      return query
      .delete()
      .where({})
      .execute();
    } catch (error) {
      this.handleExceptions(error);
    }
  }
}
