import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import LoadingPage from "./loading";
import "@/styles/globals.css";
import "@radix-ui/themes/styles.css";
import Providers from "./provider";
import PageLayout from "@/components/layout";

export const metadata: Metadata = {
  title: "Boiler Plate",
  description: "Boiler Plate",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Suspense fallback={<LoadingPage />}>
          <Providers>
            <PageLayout>{children}</PageLayout>
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
