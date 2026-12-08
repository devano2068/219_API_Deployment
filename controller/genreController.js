const { Genre, Komik } = require("../models");

exports.getAllGenre = async (req, res) => {
  try {
    const genres = await Genre.findAll({ include: [{ model: Komik, as: "komiks" }] });
    res.status(200).json({ message: "Success get all genres", data: genres });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createGenre = async (req, res) => {
  try {
    const { nama_genre } = req.body;
    const genre = await Genre.create({ nama_genre });
    res.status(201).json({ message: "Genre created successfully", data: genre });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGenre = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_genre } = req.body;
    const genre = await Genre.findByPk(id);
    if (!genre) return res.status(404).json({ message: "Genre not found" });

    await genre.update({ nama_genre });
    res.status(200).json({ message: "Genre updated successfully", data: genre });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteGenre = async (req, res) => {
  try {
    const { id } = req.params;
    const genre = await Genre.findByPk(id);
    if (!genre) return res.status(404).json({ message: "Genre not found" });

    await genre.destroy();
    res.status(200).json({ message: "Genre deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
