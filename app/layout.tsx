import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solar Survey",
  description: "Kurzcheck: Lohnt sich eine Solaranlage für Ihr Dach?",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto ">
          <Header />
          <main className="mx-auto max-w-[90%]">{children}</main>
        </div>
      </body>
    </html>
  );
}
