"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateLoanPage() {
  const router = useRouter();
  
  // State untuk data form
  const [namaPeminjam, setNamaPeminjam] = useState("");
  const [idBuku, setIdBuku] = useState("");
  const [tanggalPinjam, setTanggalPinjam] = useState("");
  
  // State untuk menyimpan daftar buku di dropdown
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mengambil daftar buku dari API saat halaman dimuat
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/buku");
        const data = await res.json();
        const bookList = data.data || data || [];
        
        // Opsional: Hanya tampilkan buku yang stoknya lebih dari 0
        const availableBooks = bookList.filter(book => book.stok > 0);
        setBooks(availableBooks);
      } catch (error) {
        console.error("Gagal mengambil daftar buku:", error);
      }
    };

    fetchBooks();
  }, []);

  // Fungsi mengirim data ke API peminjaman
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const newLoan = {
      nama_peminjam: namaPeminjam,
      id_buku: idBuku,
      tanggal_pinjam: tanggalPinjam,
      is_return: false // Default saat dipinjam adalah belum dikembalikan
    };

    try {
      const res = await fetch("http://localhost:3000/api/peminjaman", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newLoan),
      });

      if (res.ok) {
        alert("Peminjaman berhasil! Stok buku otomatis berkurang.");
        router.push("/loans"); // Kembali ke halaman daftar peminjaman
      } else {
        alert("Gagal menambahkan data peminjaman.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan sistem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tambah Peminjaman</h1>
        <Link href="/loans" className="text-gray-500 hover:text-gray-700 underline">
          Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Nama Peminjam</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-green-500"
            value={namaPeminjam}
            onChange={(e) => setNamaPeminjam(e.target.value)}
            placeholder="Masukkan nama peminjam"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Pilih Buku</label>
          <select
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-green-500 bg-white"
            value={idBuku}
            onChange={(e) => setIdBuku(e.target.value)}
          >
            <option value="" disabled>-- Pilih Buku yang Tersedia --</option>
            {books.map((book) => (
              <option key={book._id} value={book._id}>
                {book.judul} (Sisa Stok: {book.stok})
              </option>
            ))}
          </select>
          {books.length === 0 && (
            <p className="text-sm text-red-500 mt-1">*Tidak ada buku dengan stok tersedia.</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Tanggal Pinjam</label>
          <input
            type="date"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-green-500"
            value={tanggalPinjam}
            onChange={(e) => setTanggalPinjam(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || books.length === 0}
          className={`w-full text-white font-bold py-2 px-4 rounded mt-4 transition ${
            isLoading || books.length === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {isLoading ? "Menyimpan Data..." : "Simpan Peminjaman"}
        </button>
      </form>
    </div>
  );
}