import type { Metadata } from "next";
import { Bricolage_Grotesque, Google_Sans_Code, Google_Sans_Flex } from "next/font/google";
import "./globals.css";

// Display face. opsz and wdth are both used by the type scale, so both are
// requested; every other axis costs bytes for nothing.
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

// Body face. Renders first and most, so it is the one worth preloading.
const sans = Google_Sans_Flex({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// The apparatus: grades, figures, tags, nav.
const mono = Google_Sans_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gaddangi Sai Prakash · Interaction designer",
  description:
    "I design for the moment someone has to trust what a screen is telling them. Interaction designer, working from research through to code that runs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-[var(--signal)] focus:px-4 focus:py-2 focus:font-mono focus:text-meta focus:text-[var(--night)]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
