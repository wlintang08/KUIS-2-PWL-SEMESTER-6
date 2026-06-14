import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
      <h1 className="text-4xl font-extrabold text-gray-800">
        Selamat Datang di Sistem Peminjaman Buku
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl">
        Aplikasi ini dibuat untuk memenuhi tugas Kuis 2 Pemrograman Web Lanjut. Menggunakan arsitektur Microservices di backend dan Modern Web Stack (Next.js) di frontend.
      </p>
      
      <div className="flex space-x-4 mt-8">
        <Link 
          href="/books" 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-lg transition"
        >
          Kelola Buku
        </Link>
        <Link 
          href="/loans" 
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 shadow-lg transition"
        >
          Kelola Peminjaman
        </Link>
      </div>
    </div>
  );
}