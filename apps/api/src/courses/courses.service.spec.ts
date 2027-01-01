import { Test, TestingModule } from '@nestjs/testing';
import { CoursesRepository } from './courses.repository.js';
import { SEED_COURSES } from './courses.seed.js';
import { CoursesService } from './courses.service.js';

describe('CoursesService', () => {
  let service: CoursesService;

  beforeEach(async () => {
    const fake = [{ id: 1, title: 'Fake', level: 'test' }];
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CoursesService,
        CoursesRepository,
        { provide: SEED_COURSES, useValue: fake },
      ],
    }).compile();

    service = module.get<CoursesService>(CoursesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('uses the injected seed', () => {
    expect(service.findAll()).toHaveLength(1);
    expect(service.findOne(1).title).toBe('Fake');
  });
});
