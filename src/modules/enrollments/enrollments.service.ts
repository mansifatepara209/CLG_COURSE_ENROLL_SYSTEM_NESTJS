import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursesService } from '../courses/courses.service';
import { StudentsService } from '../students/students.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { Enrollment } from './enrollment.entity';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private readonly enrollmentRepository: Repository<Enrollment>,
    private readonly studentsService: StudentsService,
    private readonly coursesService: CoursesService,
  ) {}

  async create(dto: CreateEnrollmentDto): Promise<Enrollment> {
    const student = await this.studentsService.findById(dto.studentId);
    const course = await this.coursesService.findById(dto.courseId);

    const duplicate = await this.enrollmentRepository.findOne({
      where: { student: { id: student.id }, course: { id: course.id } },
    });
    if (duplicate) throw new BadRequestException('Student already enrolled in this course');

    const enrolledCount = await this.enrollmentRepository.count({
      where: { course: { id: course.id } },
    });
    if (enrolledCount >= course.maxCapacity) {
      throw new BadRequestException('Course has reached maximum capacity');
    }

    return this.enrollmentRepository.save(
      this.enrollmentRepository.create({ student, course }),
    );
  }

  findAll(): Promise<Enrollment[]> {
    return this.enrollmentRepository.find({ order: { enrolledAt: 'DESC' } });
  }
}
