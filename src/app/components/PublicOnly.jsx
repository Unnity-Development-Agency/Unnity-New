"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export default function PublicOnly({ children }) {
  return useSelectedLayoutSegment() === "admin" ? null : children;
}
