import Link from "next/link";
import EnrollButton from "@/app/components/enroll-button";
import { courses } from "@/app/lib/courses";

export default function CoursesPage() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {courses.map((course) => (
        <li key={course.id} className="rounded-xl border border-foreground/20 p-6">
          <h2 className="text-lg font-semibold">
            <Link href={`/courses/${course.id}`}>{course.title}</Link>
          </h2>
          <p className="mt-2 text-sm text-foreground/60">{course.level}</p>
          <EnrollButton title={course.title} />
        </li>
      ))}
    </ul>
  );
}
