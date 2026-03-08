import {
  Source_Sans_3,
  Playfair_Display,
  Dancing_Script,
} from "next/font/google";

export const sourcesans = Source_Sans_3({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-h2",
});

export const h1 = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-h1",
});

export const dancingscript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
