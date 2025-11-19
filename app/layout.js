import localFont from "next/font/local";
import "./globals.css";
import GridPattern from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/Providers/Theme";
import Header from "@/components/Header";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata = {
  metadataBase: new URL('https://asyncprime.netlify.app/'), 
  title: "Arham's Portfolio",
  icons: {
    icon: "/logo.png"
  },
  description: "Experienced web developer specializing in modern web technologies. View my projects, skills, and experience.",
  keywords: "web developer, fullstack developer, backend developer, frontend developer, web development, JavaScript, PHP, Python, C#, Django, portfolio",
  author: "Arham",
  robots: "index, follow",
  openGraph: {
    title: "Arham's Portfolio",
    description: "Experienced web developer specializing in modern web technologies. View my projects, skills, and experience.",
    url: "https://asyncprime.netlify.app/", 
    siteName: "Arham's Portfolio",
    images: [
      {
        url: "/Logo_main.png", 
        width: 1200,
        height: 630,
        alt: "Arham's Portfolio Thumbnail",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arham's Portfolio",
    description: "Experienced web developer specializing in modern web technologies. View my projects, skills, and experience.",
    creator: "@ofc.not_arham", // Replace with your Twitter handle
    images: ["/Logo_main.png"], // Path to your Twitter image
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.className} antialiased`}
      >

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >

          <NextTopLoader />
          <Header />

          {children}

          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'font-semibold backdrop-blur-md text-black rounded-3xl',
            }}
          />

          <GridPattern
            width={200}
            height={200}
            x={-1}
            y={-1}
            className={cn(
              "[mask-image:linear-gradient(to_bottom,white,transparent)]",
            )}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
