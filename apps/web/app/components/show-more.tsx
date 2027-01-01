"use client";

import { useState, type ReactNode } from "react";

export default function ShowMore({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6">
      <button onClick={() => setOpen(!open)} className="underline">
        {open ? "Hide syllabus" : "Show syllabus"}
      </button>
      {open && children}
    </div>
  );
}
