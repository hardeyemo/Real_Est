import * as React from "react";
import "./globals.css";

import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { ModalProvider } from "@/components/providers/modal-provider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Idris · Realty project",
  description: "Real estate solutions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "")}>
        <Toaster />
        <ModalProvider />
        {children}
      </body>
    </html>
  );
}
