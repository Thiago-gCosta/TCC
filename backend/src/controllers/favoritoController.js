const favoritoService = require("../services/favoritoService");
const AppError = require("../errors/AppError");

class FavoritoController {
    async criar(req, res, next) {
        try {
            const { titulo, texto } = req.body;

            if (!texto || !texto.trim()) {
                throw new AppError("O texto do favorito não pode estar vazio.", 400);
            }

            const favorito = await favoritoService.criar(
                req.user.id,
                titulo?.trim() || "Texto favorito",
                texto.trim()
            );

            return res.status(201).json(favorito);
        } catch (error) {
            next(error);
        }
    }

    async listar(req, res, next) {
        try {
            const favoritos = await favoritoService.listar(req.user.id);
            return res.status(200).json(favoritos);
        } catch (error) {
            next(error);
        }
    }

    async buscarPorId(req, res, next) {
        try {
            const favorito = await favoritoService.buscarPorId(
                req.params.id,
                req.user.id
            );

            if (!favorito) {
                throw new AppError("Favorito não encontrado.", 404);
            }

            return res.status(200).json(favorito);
        } catch (error) {
            next(error);
        }
    }

    async remover(req, res, next) {
        try {
            const resultado = await favoritoService.remover(
                req.params.id,
                req.user.id
            );

            if (resultado.count === 0) {
                throw new AppError("Favorito não encontrado.", 404);
            }

            return res.status(200).json({
                message: "Favorito removido com sucesso."
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new FavoritoController();