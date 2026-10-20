const favoritoService = require("../services/favoritoService");

class FavoritoController {
    async criar(req, res, next) {
        try {
            const { titulo, texto } = req.body;

            if (!texto || !texto.trim()) {
                return res.status(400).json({
                    message: "O texto do favorito não pode estar vazio."
                });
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
            const favoritos = await favoritoService.listar(
                req.user.id
            );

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
                return res.status(404).json({
                    message: "Favorito não encontrado."
                });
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
                return res.status(404).json({
                    message: "Favorito não encontrado."
                });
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