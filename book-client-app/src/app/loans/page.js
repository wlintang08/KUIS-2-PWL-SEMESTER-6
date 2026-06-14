"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function LoansPage() {
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fungsi mengambil data peminjaman
  const fetchLoans = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/peminjaman");
      const data = await res.json();
      setLoans(data.data || data || []);
      setIsLoading(false);
    } catch (error) {
      console.error("Gagal mengambil data peminjaman:", error);
      setIsLoading(false);
    }
  };

  // Fungsi untuk mengembalikan buku (Mengubah is_return jadi true)
  const handleReturn = async (id) => {
    const confirmReturn = confirm("Apakah Anda yakin buku ini sudah dikembalikan?");
    if (!confirmReturn) return;

    try {
      const res = await fetch(`http://localhost:3000/api/peminjaman/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ is_return: true }),
      });

      if (res.ok) {
        alert("Buku berhasil dikembalikan! Stok buku otomatis bertambah.");
        fetchLoans(); // Refresh tabel
      } else {
        alert("Gagal memproses pengembalian buku.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Fungsi untuk menghapus data peminjaman
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Hapus riwayat peminjaman ini?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/api/peminjaman/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Data peminjaman dihapus!");
        fetchLoans();
      } else {
        alert("Gagal menghapus data.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  return (
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-md mt-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Daftar Peminjaman</h1>
        <Link 
          href="/loans/create" 
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition shadow"
        >
          + Tambah Peminjaman
        </Link>
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500 py-10">Memuat data...</p>
      ) : loans.length === 0 ? (
        <p className="text-center text-gray-500 py-10">Belum ada data peminjaman.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-4 border-b">Nama Peminjam</th>
                <th className="p-4 border-b">ID Buku</th>
                <th className="p-4 border-b">Tanggal Pinjam</th>
                <th className="p-4 border-b">Status</th>
                <th className="p-4 border-b text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan._id} className="hover:bg-gray-50 transition border-b">
                  <td className="p-4 text-gray-800 font-medium">{loan.nama_peminjam}</td>
                  {/* Jika backend Anda melakukan populate, bisa diganti loan.id_buku.judul */}
                  <td className="p-4 text-gray-600 text-sm">{loan.id_buku?.judul || loan.id_buku}</td>
                  <td className="p-4 text-gray-600">
                    {new Date(loan.tanggal_pinjam).toLocaleDateString('id-ID')}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      loan.is_return ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {loan.is_return ? "Dikembalikan" : "Dipinjam"}
                    </span>
                  </td>
                  <td className="p-4 text-center space-x-2">
                    {!loan.is_return && (
                      <button 
                        onClick={() => handleReturn(loan._id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 shadow"
                      >
                        Kembalikan
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(loan._id)}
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