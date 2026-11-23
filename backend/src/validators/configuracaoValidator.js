const { z } = require("zod");

const configuracaoSchema = z.object({
    perfilVisao: z.enum(
        ["COMPLETA", "PARCIAL", "AUXILIAR"],
        {
            message: "Selecione um perfil de visão válido."
        }
    ),

    velocidadeLeitura: z
        .number({
            message: "A velocidade de leitura deve ser um número."
        })
        .int("A velocidade de leitura deve ser um número inteiro.")
        .min(
            100,
            "A velocidade de leitura deve ser de no mínimo 100 ms."
        )
        .max(
            5000,
            "A velocidade de leitura deve ser de no máximo 5000 ms."
        )
});

function validateConfiguracao(data) {
    return configuracaoSchema.parse(data);
}

module.exports = {
    configuracaoSchema,
    validateConfiguracao
};