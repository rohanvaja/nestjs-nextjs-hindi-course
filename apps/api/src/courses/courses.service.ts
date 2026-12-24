import { Injectable } from '@nestjs/common';

@Injectable()
export class CoursesService {
  private readonly courses = [
    { id: 1, title: 'NestJS Basics', level: 'beginner' },
    { id: 2, title: 'Next.js App Router', level: 'beginner' },
    { id: 3, title: 'Full-Stack Project', level: 'intermediate' },
  ];

  findAll() {
    return this.courses;
  }
}
