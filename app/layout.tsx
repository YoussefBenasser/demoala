import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MockProvider } from "@/lib/context/MockContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Driving School App",
  description: "Student and Monitor Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MockProvider>
          {children}
        </MockProvider>
      </body>
    </html>
  );
}
