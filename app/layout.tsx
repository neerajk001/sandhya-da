import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sandhya Pal — Data Analyst",
  description:
    "Portfolio of Sandhya Pal, a Data Analyst skilled in SQL, Python, Power BI, and statistical analysis. Turning raw data into actionable insights.",
  keywords: [
    "Data Analyst",
    "SQL",
    "Python",
    "Power BI",
    "Tableau",
    "Data Visualization",
    "Sandhya Pal",
    "Portfolio",
  ],
  authors: [{ name: "Sandhya Pal" }],
  openGraph: {
    title: "Sandhya Pal — Data Analyst",
    description:
      "Portfolio of Sandhya Pal, a Data Analyst skilled in SQL, Python, Power BI, and statistical analysis.",
    type: "website",
    locale: "en_US",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (!theme) {
                    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  }
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased pb-16 lg:pb-0">
        <ThemeProvider>
          <div className="flex flex-col flex-1">
            <MobileBottomNav />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
