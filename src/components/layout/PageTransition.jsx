"use client";

import { usePathname } from "next/navigation";

/** Replays the page-in animation whenever the route changes. */
export default function PageTransition({ children }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page">
      {children}
    </div>
  );
}
