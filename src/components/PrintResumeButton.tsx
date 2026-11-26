"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950 shadow-sm hover:brightness-110 transition"
    >
      <Printer className="h-4 w-4" />
      Print / Save PDF
    </button>
  );
}
