const Buku = require("../models/Buku");

// GET ALL
exports.getAllBuku = async (req, res) => {
  try {
    const buku = await Buku.find();
    res.json(buku);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
exports.getBukuById = async (req, res) => {
  try {
    const buku = await Buku.findById(req.params.id);

    if (!buku) {
      return res.status(404).json({
        message: "Buku tidak ditemukan",
      });
    }

    res.json(buku);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE
exports.createBuku = async (req, res) => {
  try {
    const buku = await Buku.create(req.body);

    res.status(201).json({
      message: "Buku berhasil ditambahkan",
      data: buku,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.updateBuku = async (req, res) => {
  try {
    const buku = await Buku.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!buku) {
      return res.status(404).json({
        message: "Buku tidak ditemukan",
      });
    }

    res.json({
      message: "Buku berhasil diupdate",
      data: buku,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteBuku = async (req, res) => {
  try {
    const buku = await Buku.findByIdAndDelete(req.params.id);

    if (!buku) {
      return res.status(404).json({
        message: "Buku tidak ditemukan",
      });
    }

    res.json({
      message: "Buku berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};