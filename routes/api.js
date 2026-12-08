const express = require("express");
const router = express.Router();

const genreController = require("../controller/genreController");
const penulisController = require("../controller/penulisController");
const komikController = require("../controller/komikController");
const verifyToken = require("../middleware/authMiddleware");

// Auth & Penulis
router.post("/register", penulisController.register);
router.post("/login", penulisController.login);
router.get("/penulis", penulisController.getAllPenulis);

// Genre
router.get("/genre", genreController.getAllGenre);
router.post("/genre", verifyToken, genreController.createGenre);
router.put("/genre/:id", verifyToken, genreController.updateGenre);
router.delete("/genre/:id", verifyToken, genreController.deleteGenre);

// Komik
router.get("/komik", komikController.getAllKomik);
router.get("/komik/:id", komikController.getKomikById);
router.post("/komik", verifyToken, komikController.createKomik);
router.put("/komik/:id", verifyToken, komikController.updateKomik);
router.delete("/komik/:id", verifyToken, komikController.deleteKomik);

module.exports = router;
