import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller.js';
import { CoursesRepository } from './courses.repository.js';
import { demoCourses, SEED_COURSES, seedCourses } from './courses.seed.js';
import { CoursesService } from './courses.service.js';

@Module({
  controllers: [CoursesController],
  providers: [
    CoursesService,
    CoursesRepository,
    {
      provide: SEED_COURSES,
      useFactory: () =>
        process.env.SEED === 'demo' ? demoCourses : seedCourses,
    },
  ],
})
export class CoursesModule {}
