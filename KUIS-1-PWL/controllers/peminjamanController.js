const Peminjaman = require("../models/Peminjaman");
const Buku = require("../models/Buku");

// GET ALL
exports.getAllPeminjaman = async (req, res) => {
  try {
    const data = await Peminjaman.find().populate("id_buku");

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
exports.getPeminjamanById = async (req, res) => {
  try {
    const data = await Peminjaman.findById(req.params.id)
      .populate("id_buku");

    if (!data) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE PEMINJAMAN
exports.createPeminjaman = async (req, res) => {
  try {
    const buku = await Buku.findById(req.body.id_buku);

    if (!buku) {
      return res.status(404).json({
        message: "Buku tidak ditemukan",
      });
    }

    if (buku.stok <= 0) {
      return res.status(400).json({
        message: "Stok buku habis",
      });
    }

    // kurangi stok
    buku.stok -= 1;
    await buku.save();

    // simpan peminjaman
    const peminjaman = await Peminjaman.create(req.body);

    res.status(201).json({
      message: "Peminjaman berhasil",
      data: peminjaman,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PEMINJAMAN
exports.updatePeminjaman = async (req, res) => {
  try {
    const peminjaman = await Peminjaman.findById(req.params.id);

    if (!peminjaman) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    // jika pengembalian
    if (
      req.body.is_return === true &&
      peminjaman.is_return === false
    ) {
      const buku = await Buku.findById(
        peminjaman.id_buku
      );

      if (buku) {
        buku.stok += 1;
        await buku.save();
      }
    }

    const updated = await Peminjaman.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Peminjaman berhasil diupdate",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deletePeminjaman = async (req, res) => {
  try {
    const data = await Peminjaman.findByIdAndDelete(
      req.params.id
    );

    if (!data) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    res.json({
      message: "Peminjaman berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};