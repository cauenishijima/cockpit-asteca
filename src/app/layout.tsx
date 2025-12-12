import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cockpit - Asteca",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<html lang="pt-br" className="">
      <body
        className={"antialiased"}
      >
        {children}
      </body>
    </html>
  );
}
