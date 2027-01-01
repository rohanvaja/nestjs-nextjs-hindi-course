import { notFound } from "next/navigation";
import ShowMore from "@/app/components/show-more";
import Syllabus from "@/app/components/syllabus";
import { courses } from "@/app/lib/courses";

export default async function CoursePage({ params }: PageProps<"/courses/[id]">) {
  const { id } = await params;
  const course = courses.find((c) => c.id === Number(id));
  if (!course) notFound();

  return (
    <article className="rounded-xl border border-foreground/20 p-6">
      <h2 className="text-2xl font-semibold">{course.title}</h2>
      <p className="mt-2 text-foreground/60">Level: {course.level}</p>
      <ShowMore>
        <Syllabus id={course.id} />
      </ShowMore>
    </article>
  );
}
