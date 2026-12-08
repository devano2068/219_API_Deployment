const { Komik, Penulis, Genre } = require("../models");

exports.getAllKomik = async (req, res) => {
  try {
    const komiks = await Komik.findAll({
      include: [
        { model: Penulis, as: "penulis", attributes: ["id", "nama_penulis", "email"] },
        { model: Genre, as: "genre", attributes: ["id", "nama_genre"] }
      ]
    });
    res.status(200).json({ message: "Success get all komik", data: komiks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getKomikById = async (req, res) => {
  try {
    const { id } = req.params;
    const komik = await Komik.findByPk(id, {
      include: [
        { model: Penulis, as: "penulis", attributes: ["id", "nama_penulis", "email"] },
        { model: Genre, as: "genre", attributes: ["id", "nama_genre"] }
      ]
    });
    if (!komik) return res.status(404).json({ message: "Komik not found" });
    res.status(200).json({ message: "Success get komik", data: komik });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createKomik = async (req, res) => {
  try {
    const { judul, deskripsi, penulisId, genreId } = req.body;
    const komik = await Komik.create({ judul, deskripsi, penulisId, genreId });
    res.status(201).json({ message: "Komik created successfully", data: komik });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateKomik = async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, deskripsi, penulisId, genreId } = req.body;
    const komik = await Komik.findByPk(id);
    if (!komik) return res.status(404).json({ message: "Komik not found" });

    await komik.update({ judul, deskripsi, penulisId, genreId });
    res.status(200).json({ message: "Komik updated successfully", data: komik });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteKomik = async (req, res) => {
  try {
    const { id } = req.params;
    const komik = await Komik.findByPk(id);
    if (!komik) return res.status(404).json({ message: "Komik not found" });

    await komik.destroy();
    res.status(200).json({ message: "Komik deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
