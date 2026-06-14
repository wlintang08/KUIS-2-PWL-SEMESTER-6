const mongoose = require("mongoose");

const bukuSchema = new mongoose.Schema(
  {
    judul: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    tahun_terbit: {
      type: Number,
      required: true,
    },
    stok: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Buku", bukuSchema);