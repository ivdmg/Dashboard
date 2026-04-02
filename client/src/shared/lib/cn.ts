import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...classNameParts: ClassValue[]) =>
  twMerge(clsx(classNameParts));
