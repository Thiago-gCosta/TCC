const express = require("express");

const router = express.Router();

const favoritoController = require("../controllers/favoritoController");
const authMiddleware = require("../middleware/authMiddleware");

router.post(
    "/",
    authMiddleware,
    favoritoController.criar
);

router.get(
    "/",
    authMiddleware,
    favoritoController.listar
);

router.get(
    "/:id",
    authMiddleware,
    favoritoController.buscarPorId
);

router.delete(
    "/:id",
    authMiddleware,
    favoritoController.remover
);

module.exports = router;