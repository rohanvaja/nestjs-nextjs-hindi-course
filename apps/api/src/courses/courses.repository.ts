import { Inject, Injectable } from '@nestjs/common';
import { type Course, SEED_COURSES } from './courses.seed.js';

@Injectable()
export class CoursesRepository {
  private readonly courses: Course[];
  private nextId: number;

  constructor(@Inject(SEED_COURSES) seed: Course[]) {
    this.courses = [...seed];
    this.nextId = seed.length + 1;
  }

  findAll() {
    return this.courses;
  }

  add(title: string, level: string) {
    const course = { id: this.nextId++, title, level };
    this.courses.push(course);
    return course;
  }

  remove(id: number) {
    const index = this.courses.findIndex((course) => course.id === id);
    this.courses.splice(index, 1);
  }
}
