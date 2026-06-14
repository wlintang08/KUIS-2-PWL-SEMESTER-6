"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params; // Mengambil ID dari URL
  
  // State untuk menyimpan inputan form
  const [judul, setJudul] = useState("");
  const [author, setAuthor] = useState("");
  const [tahunTerbit, setTahunTerbit] = useState("");
  const [stok, setStok] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // Mengambil data buku berdasarkan ID saat halaman pertama kali dibuka
  useEffect(() => {
    const fetchBookDetail = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/buku/${id}`);
        const data = await res.json();
        
        // Menyesuaikan dengan response backend
        const bookData = data.data || data; 
        
        // Mengisi form dengan data buku yang sudah ada
        setJudul(bookData.judul);
        setAuthor(bookData.author);
        setTahunTerbit(bookData.tahun_terbit);
        setStok(bookData.stok);
        setIsFetching(false);
      } catch (error) {
        console.error("Gagal mengambil data buku:", error);
        alert("Gagal mengambil data buku.");
        setIsFetching(false);
      }
    };

    if (id) {
      fetchBookDetail();
    }
  }, [id]);

  // Fungsi untuk mengirim data perubahan ke backend (PUT)
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsLoading(true);

    const updatedBook = {
      judul: judul,
      author: author,
      tahun_terbit: parseInt(tahunTerbit),
      stok: parseInt(stok),
    };

    try {
      const res = await fetch(`http://localhost:3000/api/buku/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedBook),
      });

      if (res.ok) {
        alert("Data buku berhasil diperbarui!");
        router.push("/books"); // Kembali ke halaman daftar buku
      } else {
        alert("Gagal memperbarui data buku.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan sistem.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <p className="text-center mt-20 text-gray-500">Memuat data buku...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Edit Data Buku</h1>
        <Link href="/books" className="text-gray-500 hover:text-gray-700 underline">
          Batal
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Judul Buku</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-yellow-500"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Author (Penulis)</label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-yellow-500"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Tahun Terbit</label>
          <input
            type="number"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-yellow-500"
            value={tahunTerbit}
            onChange={(e) => setTahunTerbit(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Stok Buku</label>
          <input
            type="number"
            required
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-yellow-500"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full text-white font-bold py-2 px-4 rounded mt-4 transition ${
            isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"
          }`}
        >
          {isLoading ? "Menyimpan Perubahan..." : "Update Buku"}
        </button>
      </form>
    </div>
  );
}