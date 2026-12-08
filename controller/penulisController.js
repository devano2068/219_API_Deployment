const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Penulis, Komik } = require("../models");

exports.register = async (req, res) => {
  try {
    const { nama_penulis, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const penulis = await Penulis.create({
      nama_penulis,
      email,
      password: hashedPassword
    });
    res.status(201).json({
      message: "Penulis registered successfully",
      data: { id: penulis.id, nama_penulis: penulis.nama_penulis, email: penulis.email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const penulis = await Penulis.findOne({ where: { email } });
    if (!penulis) return res.status(404).json({ message: "Penulis not found" });

    const isMatch = await bcrypt.compare(password, penulis.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: penulis.id, email: penulis.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "1d" }
    );

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPenulis = async (req, res) => {
  try {
    const penulis = await Penulis.findAll({
      attributes: { exclude: ["password"] },
      include: [{ model: Komik, as: "komiks" }]
    });
    res.status(200).json({ message: "Success get all penulis", data: penulis });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
