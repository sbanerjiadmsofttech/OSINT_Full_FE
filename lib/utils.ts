import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function capitalizeFirstLetter(string: string) {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
}

const chartColorsDark = [
  "#E15759", // gentle red
  "#F28E2B", // soft orange
  "#4E79A7", // muted blue
  "#59A14F", // calm green
  "#76B7B2", // teal
  "#EDC949", // warm yellow
  "#AF7AA1", // dusty purple
  "#FF9DA7", // soft pink
  "#9C755F", // muted brown
  "#BAB0AC", // cool gray

  "#2F6F9F", // deeper muted blue
  "#E17C05", // burnt orange
  "#3E8E41", // forest green
  "#D45050", // brick red
  "#55A9A3", // deeper teal
  "#D4B23C", // mustard
  "#8F6C8F", // mauve purple
  "#E58C98", // rose
  "#7A5C4B", // cocoa brown
  "#8E8E93", // neutral gray
];

export function getRandomChartColor(index: number): string {
  const idx = Math.floor(Math.random() * chartColorsDark.length);
  return chartColorsDark[index];
}
