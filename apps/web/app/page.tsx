import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl p-10">
      <h1 className="text-4xl font-bold">The Scaled Stack</h1>
      <Link href="/courses" className="mt-6 inline-block underline">
        See all courses
      </Link>
    </main>
  );
}
