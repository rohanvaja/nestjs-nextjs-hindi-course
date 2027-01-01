export interface Course {
  id: number;
  title: string;
  level: string;
}

export const SEED_COURSES = Symbol('SEED_COURSES');

export const seedCourses: Course[] = [
  { id: 1, title: 'NestJS Basics', level: 'beginner' },
  { id: 2, title: 'Next.js App Router', level: 'beginner' },
  { id: 3, title: 'Full-Stack Project', level: 'intermediate' },
];

export const demoCourses: Course[] = [
  { id: 1, title: 'Demo Course', level: 'beginner' },
];
