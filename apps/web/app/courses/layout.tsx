export default function CoursesLayout({ children }: LayoutProps<"/courses">) {
  return (
    <main className="mx-auto w-full max-w-4xl p-10">
      <h1 className="text-4xl font-bold">Our Courses</h1>
      <input
        aria-label="My notes"
        placeholder="My notes"
        className="my-6 w-full rounded-lg border border-foreground/20 px-4 py-2"
      />
      {children}
    </main>
  );
}
