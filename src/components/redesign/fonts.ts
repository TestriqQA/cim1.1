import { Outfit, Poppins } from "next/font/google";

// The approved heading font is Codec Pro, which needs a paid web licence for our
// domain. Outfit stands in until the licence is bought. To switch, load the
// licensed files with next/font/local here and keep the same variable name;
// nothing else changes.
const heading = Outfit({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--rd-font-heading",
});

const text = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--rd-font-text",
});

export const redesignFonts = `${heading.variable} ${text.variable}`;
