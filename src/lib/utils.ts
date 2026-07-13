import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class names safely, resolving conflicts (e.g. "px-2 px-4" -> "px-4").
 * This is the standard utility used across every component in this project —
 * import it instead of concatenating className strings manually.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
