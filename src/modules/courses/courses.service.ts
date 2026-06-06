import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
  ) {}

  async create(dto: CreateCourseDto): Promise<Course> {
    const existing = await this.courseRepository.findOne({ where: { code: dto.code } });
    if (existing) throw new BadRequestException('Course code already exists');
    return this.courseRepository.save(this.courseRepository.create(dto));
  }

  findAll(): Promise<Course[]> {
    return this.courseRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findById(id: number): Promise<Course> {
    const course = await this.courseRepository.findOne({ where: { id } });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }
}
