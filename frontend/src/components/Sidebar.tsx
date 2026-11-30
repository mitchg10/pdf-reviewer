"use client";
import Link from "next/link";
import { useStored } from "@/lib/useStored";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "./ui";

const parseOpen = (raw: string | null) => raw !== "false"; // open unless explicitly closed

export function Sidebar() {
  const [open, setOpen] = useStored("sidebar-open", true, parseOpen);
  if (!open) {
    return (
      <div className="flex w-10 shrink-0 flex-col items-center border-r border-line bg-surface p-1.5">
        <Button variant="ghost" aria-label="Show sidebar" className="px-2" onClick={() => setOpen(true)}>
          ›
        </Button>
      </div>
    );
  }
  return (
    <nav className="flex w-48 shrink-0 flex-col gap-1 border-r border-line bg-surface p-3 text-sm">
      <div className="mb-3 flex items-center justify-between px-2">
        <span className="font-semibold">PDF Reviewer</span>
        <Button variant="ghost" aria-label="Hide sidebar" className="px-2 py-0.5" onClick={() => setOpen(false)}>
          ‹
        </Button>
      </div>
      <Link href="/" className="rounded-md px-2 py-1.5 hover:bg-background">
        Documents
      </Link>
      <Link href="/models" className="rounded-md px-2 py-1.5 hover:bg-background">
        Models
      </Link>
      <div className="mt-auto">
        <ThemeToggle />
      </div>
    </nav>
  );
}
