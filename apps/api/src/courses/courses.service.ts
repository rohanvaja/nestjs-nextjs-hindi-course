import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';

@Injectable()
export class CoursesService {
  private readonly courses = [
    { id: 1, title: 'NestJS Basics', level: 'beginner' },
    { id: 2, title: 'Next.js App Router', level: 'beginner' },
    { id: 3, title: 'Full-Stack Project', level: 'intermediate' },
  ];
  private nextId = 4;

  findAll(level?: string) {
    if (!level) return this.courses;
    return this.courses.filter((course) => course.level === level);
  }

  findOne(id: number) {
    const course = this.courses.find((course) => course.id === id);
    if (!course) throw new NotFoundException(`Course ${id} not found`);
    return course;
  }

  create(dto: CreateCourseDto) {
    const course = { id: this.nextId++, title: dto.title, level: dto.level };
    this.courses.push(course);
    return course;
  }

  remove(id: number) {
    const course = this.findOne(id);
    this.courses.splice(this.courses.indexOf(course), 1);
  }
}
