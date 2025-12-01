import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Explorer",
  description:
    "SPA со списком продуктов, избранным и возможностью создавать свои карточки.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
              <Link href="/products" className="text-lg font-semibold">
                Product Explorer
              </Link>
              <div className="flex items-center gap-3 text-sm font-medium">
                <Link
                  href="/products"
                  className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  Продукты
                </Link>
                <Link
                  href="/create-product"
                  className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-800"
                >
                  Создать продукт
                </Link>
              </div>
            </nav>
          </header>
          <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-8">
            {children}
          </main>
          <footer className="border-t border-slate-200 bg-white/80 py-4 text-center text-sm text-slate-500">
            Демо SPA · Данные: dummyjson.com
          </footer>
        </div>
      </body>
    </html>
  );
}
