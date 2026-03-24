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

// Map the currency code returned by ipapi to our supported codes

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)", rate: 0 },
  { code: "INR", symbol: "\u20B9", label: "INR (\u20B9)", rate: 0 },
  { code: "EUR", symbol: "\u20AC", label: "EUR (\u20AC)", rate: 0 },
  { code: "GBP", symbol: "\u00A3", label: "GBP (\u00A3)", rate: 0 },
] as const;
type CurrencyCode = (typeof CURRENCIES)[number]["code"];

const CURRENCY_MAP: Record<string, CurrencyCode> = {
  USD: "USD",
  INR: "INR",
  EUR: "EUR",
  GBP: "GBP",
};

export async function getRealtimeCurrencyRates() {
  // Build the symbols param string
  const symbols = CURRENCIES.map((c) => c.code)
    .filter((code) => code !== "USD")
    .join(",");
  // Fallback: static rates if request fails
  const fallback = {
    USD: 1,
    INR: 83.5,
    EUR: 0.92,
    GBP: 0.79,
  };

  try {
    // const res = await fetch(
    //   `https://api.exchangerate.host/latest?base=USD&symbols=${symbols}`
    // );
    const res = await fetch(`https://open.er-api.com/v6/latest/USD`);

    if (!res.ok) throw new Error("Failed to fetch rates");
    const data = await res.json();
    if (data.result === "success") {
      const rates = {
        USD: data.rates.USD,
        INR: data.rates.INR,
        EUR: data.rates.EUR,
        GBP: data.rates.GBP,
      };
      // console.log("rates", rates);
      return rates;
    }
    return fallback;
  } catch (err) {
    // Return fallback if error
    return fallback;
  }
}
