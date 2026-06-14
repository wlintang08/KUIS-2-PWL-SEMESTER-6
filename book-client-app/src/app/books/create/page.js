"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateBookPage() {
  const router = useRouter();
  
  // State untuk menyimpan inputan form
  const [judul, setJudul] = useState("");
  const [author, setAuthor] = useState("");
  const [tahunTerbit, setTahunTerbit] = useState("");
  const [stok, setStok] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fungsi untuk mengirim data ke backend
  const handleSubmit = async (e) => {
    e.preventDefault(); // Mencegah reload halaman
    setIsLoading(true);

    const newBook = {
      judul: judul,
      author: author,
      tahun_terbit: parseInt(tahunTerbit),
      stok: parseInt(stok),
    };

    try {
      const res = await fetch("http://localhost:3000/api/buku", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBook),
      });

      if (res.ok) {
        alert("Buku berhasil ditambahkan!");
        router.push("/books"); // Kembali ke halaman daftar buku
      } else {
        alert("Gagal menambahkan buku.");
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
        <h1 className="text-2xl font-bold text-gray-800">Tambah Buku Baru</h1>
        <Link href="/books" className="text-gray-500 hover:text-gray-700 underline">
          Kembali
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Judul Buku</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Masukkan judul buku"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Author (Penulis)</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Masukkan nama penulis"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Tahun Terbit</label>
          <input
            type="number"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            value={tahunTerbit}
            onChange={(e) => setTahunTerbit(e.target.value)}
            placeholder="Contoh: 2024"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Stok Buku</label>
          <input
            type="number"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            placeholder="Masukkan jumlah stok"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full text-white font-bold py-2 px-4 rounded mt-4 transition ${
            isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isLoading ? "Menyimpan..." : "Simpan Buku"}
        </button>
      </form>
    </div>
  );
}