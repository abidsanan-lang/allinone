"use client";

import { useSyncExternalStore } from "react";

/** Packages the visitor has marked with the heart. Kept only in their own browser. */
const KEY = "saved-packages";
const listeners = new Set<() => void>();
let memory = "";

const read = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return memory;
  }
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};
const parse = (value: string) => value.split(",").filter(Boolean);

export const useSaved = () => parse(useSyncExternalStore(subscribe, read, () => ""));

export function toggleSaved(slug: string) {
  const saved = parse(read());
  memory = (saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug]).join(",");
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    // Storage is blocked: the heart still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}
