import { ViewTransition, type ReactNode } from "react";

/** Wraps the content of every page.tsx: the old page fades out, the new one fades in and rises. Rules are in globals.css. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <ViewTransition enter="page-in" exit="page-out" default="none">{children}</ViewTransition>;
}
