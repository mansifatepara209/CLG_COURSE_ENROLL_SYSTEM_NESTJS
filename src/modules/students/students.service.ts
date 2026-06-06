import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async create(dto: CreateStudentDto): Promise<Student> {
    const existing = await this.studentRepository.findOne({ where: { email: dto.email } });
    if (existing) throw new BadRequestException('Student email already exists');
    return this.studentRepository.save(this.studentRepository.create(dto));
  }

  findAll(): Promise<Student[]> {
    return this.studentRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findById(id: number): Promise<Student> {
    const student = await this.studentRepository.findOne({ where: { id } });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }
}
