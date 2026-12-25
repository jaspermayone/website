// components/PhotoShield.tsx
"use client";

import { cn } from "@/lib/utils";

// Casual-deterrence wrapper for the photo gallery: blocks the right-click
// menu, drag-to-save, and text selection. This deters quick saves only —
// it cannot stop screenshots or the network tab.
export default function PhotoShield({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("select-none", className)}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
