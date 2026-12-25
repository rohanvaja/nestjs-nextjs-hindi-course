"use client";

import { useState } from "react";

export default function EnrollButton() {
  const [enrolled, setEnrolled] = useState(false);

  return (
    <button
      onClick={() => setEnrolled(true)}
      className="mt-4 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background"
    >
      {enrolled ? "Enrolled ✓" : "Enroll"}
    </button>
  );
}
