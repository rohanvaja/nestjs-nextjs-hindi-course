import EnrollButton from "@/app/components/enroll-button";

const courses = [
  { id: 1, title: "NestJS Basics", level: "beginner" },
  { id: 2, title: "Next.js App Router", level: "beginner" },
  { id: 3, title: "Full-Stack Project", level: "intermediate" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-10">
      <h1 className="text-4xl font-bold">Our Courses</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id} className="rounded-xl border border-foreground/20 p-6">
            <h2 className="text-lg font-semibold">{course.title}</h2>
            <p className="mt-2 text-sm text-foreground/60">{course.level}</p>
            <EnrollButton />
          </li>
        ))}
      </ul>
    </main>
  );
}
