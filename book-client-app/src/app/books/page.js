"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fungsi untuk mengambil data buku dari Backend
  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/buku"); 
      const data = await res.json();
      
      // Menyesuaikan dengan struktur response backend Anda
      setBooks(data.data || data || []); 
      setIsLoading(false);
    } catch (error) {
      console.error("Gagal mengambil data buku:", error);
      setIsLoading(false);
    }
  };

  // Fungsi untuk menghapus buku
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Apakah Anda yakin ingin menghapus buku ini?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/api/buku/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Buku berhasil dihapus!");
        fetchBooks(); // Refresh tabel setelah dihapus
      } else {
        alert("Gagal menghapus buku.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-md mt-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Daftar Buku</h1>
        <Link 
          href="/books/create" 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition shadow"
        >
          + Tambah Buku
        </Link>
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500 py-10">Memuat data...</p>
      ) : books.length === 0 ? (
        <p className="text-center text-gray-500 py-10">Belum ada data buku.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-4 border-b">Judul</th>
                <th className="p-4 border-b">Author</th>
                <th className="p-4 border-b">Tahun Terbit</th>
                <th className="p-4 border-b">Stok</th>
                <th className="p-4 border-b text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book._id} className="hover:bg-gray-50 transition border-b">
                  <td className="p-4 text-gray-800 font-medium">{book.judul}</td>
                  <td className="p-4 text-gray-600">{book.author}</td>
                  <td className="p-4 text-gray-600">{book.tahun_terbit}</td>
                  <td className="p-4 text-gray-600">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${book.stok > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {book.stok}
                    </span>
                  </td>
                  <td className="p-4 text-center space-x-2">
                    <Link 
                      href={`/books/edit/${book._id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 shadow"
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDelete(book._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 shadow"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}