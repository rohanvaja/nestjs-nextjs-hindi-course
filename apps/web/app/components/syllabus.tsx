import { syllabus } from "@/app/lib/syllabus";

export default function Syllabus({ id }: { id: number }) {
  return (
    <ol className="mt-4 list-decimal pl-6">
      {syllabus[id].map((topic) => (
        <li key={topic}>{topic}</li>
      ))}
    </ol>
  );
}
