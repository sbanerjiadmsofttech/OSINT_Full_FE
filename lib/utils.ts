import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

const chartColorsDark: string[] = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#A28CFD",
  "#FF5C8D",
  "#FFD464",
  "#00CFDE",
  "#8BEDA6",
  "#FA8072",
  "#6457A6",
  "#3F72AF",
  "#F67280",
  "#374785",
  "#43AA8B",
  "#4361EE",
  "#FFC300",
  "#7B2FF2",
  "#F6416C",
  "#03DAC6",
  "#B197FC",
  "#E07A5F",
  "#2B2D42",
  "#29A19C",
  "#F5B7B1",
  "#7AC74F",
  "#B5EAEA",
  "#F9C74F",
  "#B983FF",
  "#8A56E2",
  "#FF7E67",
  "#3F51B5",
  "#CCF381",
  "#8860D0",
  "#F38181",
  "#283149",
  "#54A0FF",
  "#10A881",
  "#E5D68A",
  "#30475E",
  "#A8D8EA",
  "#5D5C61",
  "#3FEEE6",
  "#A28089",
  "#3490DE",
  "#00B8A9",
  "#E84545",
  "#E17055",
  "#00587A",
  "#43C6AC",
];

export function getRandomChartColor(): string {
  const idx = Math.floor(Math.random() * chartColorsDark.length);
  return chartColorsDark[idx];
}
