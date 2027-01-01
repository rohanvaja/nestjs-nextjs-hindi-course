import { Injectable, NotFoundException } from '@nestjs/common';
import { CoursesRepository } from './courses.repository.js';
import { CreateCourseDto } from './dto/create-course.dto.js';

@Injectable()
export class CoursesService {
  constructor(private readonly repository: CoursesRepository) {}

  findAll(level?: string) {
    const courses = this.repository.findAll();
    if (!level) return courses;
    return courses.filter((course) => course.level === level);
  }

  findOne(id: number) {
    const course = this.repository.findAll().find((course) => course.id === id);
    if (!course) throw new NotFoundException(`Course ${id} not found`);
    return course;
  }

  create(dto: CreateCourseDto) {
    return this.repository.add(dto.title, dto.level);
  }

  remove(id: number) {
    this.findOne(id);
    this.repository.remove(id);
  }
}
