const prisma = require("../config/prisma");
const AppError = require("../errors/AppError");
class HistoricoService {
    async criar(usuarioId, textoOriginal, dadosESP) {
        return await prisma.historico.create({
            data: {
                usuarioId,
                textoOriginal,
                dadosESP: JSON.stringify(dadosESP)
            }
        });
    }

    async listar(usuarioId) {
        return await prisma.historico.findMany({
            where: {
                usuarioId
            },
            orderBy: {
                dataConversao: "desc"
            }
        });
    }

    async buscarPorId(id, usuarioId) {
        const historico = await prisma.historico.findFirst({
            where: {
                id,
                usuarioId
            }
        });

        if (!historico) {
            throw new AppError("Histórico não encontrado", 404); 
        }

        return historico;
    }
}

module.exports = new HistoricoService();