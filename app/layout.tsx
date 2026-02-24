import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// 1. Setup the Premium Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: '--font-playfair' 
});

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: '--font-jakarta' 
});

export const metadata = {
  title: "Quizcura | Premium Medical Knowledge",
  description: "Elevating medical education at AIIMS Kalyani.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 2. Apply the dark medical background and fonts globally
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.variable} ${playfair.variable} font-sans bg-[#0B1120] text-slate-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200`}>
        {children}
      </body>
    </html>
  );
}