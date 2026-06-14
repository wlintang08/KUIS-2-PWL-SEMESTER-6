import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Sistem Peminjaman Buku",
  description: "Aplikasi Kuis 2 PWL",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        {/* Navbar */}
        <nav className="bg-blue-600 text-white shadow-md">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">
              📚 Perpus PWL
            </Link>
            <div className="space-x-6">
              <Link href="/books" className="hover:text-blue-200 transition">
                Data Buku
              </Link>
              <Link href="/loans" className="hover:text-blue-200 transition">
                Data Peminjaman
              </Link>
            </div>
          </div>
        </nav>

        {/* Konten Utama */}
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}