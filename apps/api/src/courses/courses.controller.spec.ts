import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CoursesController } from './courses.controller.js';
import { CoursesModule } from './courses.module.js';

describe('CoursesController', () => {
  let controller: CoursesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [CoursesModule],
    }).compile();

    controller = module.get<CoursesController>(CoursesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('filters by level', () => {
    expect(controller.findAll('beginner')).toHaveLength(2);
  });

  it('finds one course by id', () => {
    expect(controller.findOne(1).title).toBe('NestJS Basics');
  });

  it('throws 404 for an unknown id', () => {
    expect(() => controller.findOne(99)).toThrow(NotFoundException);
  });

  it('creates a course with the next id', () => {
    const course = controller.create({ title: 'Docker', level: 'beginner' });
    expect(course.id).toBe(4);
  });
});
