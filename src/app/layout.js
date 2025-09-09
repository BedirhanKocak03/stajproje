import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/performance.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import ErrorBoundary from "@/components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata = {
  title: "Pastacılık Kursu Platformu",
  description: "Profesyonel pastacılık kursları ile yeteneklerinizi geliştirin",
  keywords: "pastacılık, kurs, eğitim, online, pasta, tart, kurabiye",
  authors: [{ name: "Pastacılık Akademisi" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Pastacılık Kursu Platformu",
    description: "Profesyonel pastacılık kursları ile yeteneklerinizi geliştirin",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased smooth-scroll`}
      >
        <ErrorBoundary>
          <AuthProvider>
            <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex flex-col layout-stable">
              <Navigation />
              <main className="flex-1">{children}</main>
              <Footer />
              <Toaster />
            </div>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
