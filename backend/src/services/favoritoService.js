const prisma = require("../config/prisma");

class FavoritoService {
    async criar(usuarioId, titulo, texto) {
        return await prisma.favorito.create({
            data: {
                usuarioId,
                titulo,
                texto
            }
        });
    }

    async listar(usuarioId) {
        return await prisma.favorito.findMany({
            where: {
                usuarioId
            },
            orderBy: [
                {
                    ordem: "asc"
                },
                {
                    dataCriacao: "desc"
                }
            ]
        });
    }

    async buscarPorId(id, usuarioId) {
        return await prisma.favorito.findFirst({
            where: {
                id,
                usuarioId
            }
        });
    }

    async remover(id, usuarioId) {
        return await prisma.favorito.deleteMany({
            where: {
                id,
                usuarioId
            }
        });
    }
}

module.exports = new FavoritoService();