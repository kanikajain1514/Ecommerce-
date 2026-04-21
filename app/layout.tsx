import Navbar from "../component/Navbar";
import React from "react";
import "./globals.css";
import Footer from "@/component/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        
        {children}
        <Footer />
      </body>
    </html>
  );
}