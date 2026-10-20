
const { z } = require("zod");

const braileSchema = z.object({
    texto: z
        .string()
        .trim()
        .min(1, "O texto não pode estar vazio.")
        .max(500, "O texto deve possuir no máximo 500 caracteres."),

    modo: z.enum(
        ["automatico", "manual"],
        {
            message: "O modo deve ser 'automatico' ou 'manual'."
        }
    ),

    velocidadeLeitura: z
        .number({
            message: "A velocidade de leitura deve ser um número."
        })
        .int("A velocidade de leitura deve ser um número inteiro.")
        .min(100, "A velocidade deve ser de no mínimo 100 ms.")
        .max(5000, "A velocidade deve ser de no máximo 5000 ms.")
        .optional()
});

function validateBraile(data) {
    return braileSchema.parse(data);
}

module.exports = {
    braileSchema,
    validateBraile
};
