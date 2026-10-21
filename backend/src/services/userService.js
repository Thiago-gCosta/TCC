const prisma = require("../config/prisma");
const AppError = require("../errors/AppError");
const bcrypt = require("bcrypt");

class UserService {
    async create(data) {
        const usuarioExistente = await prisma.usuario.findUnique({
            where: {
                email: data.email
            }
        });

        if (usuarioExistente) {
            throw new AppError(
                "E-mail já cadastrado.",
                409
            );
        }

        const senhaCriptografada = await bcrypt.hash(
            data.senha,
            10
        );

        // Extrahendis solum proprietates congruentes ad model Usuario
        const { nome, email, descricao, perfilVisao } = data;

        const usuario = await prisma.usuario.create({
            data: {
                nome,
                email,
                descricao,
                senha: senhaCriptografada,
                configuracao: {
                    create: {
                        perfilVisao: perfilVisao || "COMPLETA"
                    }
                }
            },
            include: {
                configuracao: true
            }
        });

        const { senha, ...usuarioSemSenha } = usuario;

        return {
            message: "Usuário cadastrado com sucesso.",
            usuario: usuarioSemSenha
        };
    }

    async obterConfiguracao(id) {
        const configuracao = await prisma.configuracao.findUnique({
            where: {
                usuarioId: id
            }
        });

        if (!configuracao) {
            throw new AppError(
                "Configuração do usuário não encontrada.",
                404
            );
        }

        return configuracao;
    }

    async atualizarConfiguracao(id, data) {
        const configuracao = await prisma.configuracao.findUnique({
            where: {
                usuarioId: id
            }
        });

        if (!configuracao) {
            throw new AppError(
                "Configuração do usuário não encontrada.",
                404
            );
        }

        return prisma.configuracao.update({
            where: {
                usuarioId: id
            },
            data: {
                perfilVisao: data.perfilVisao,
                velocidadeLeitura: data.velocidadeLeitura
            }
        });
    }

    async me(id) {
        const usuario = await prisma.usuario.findUnique({
            where: {
                id
            },
            include: {
                configuracao: true
            }
        });

        if (!usuario) {
            throw new AppError(
                "Usuário não encontrado.",
                404
            );
        }

        const { senha, ...usuarioSemSenha } = usuario;

        return usuarioSemSenha;
    }

    async findAll() {}

    async findById(id) {}

    async update(id, data) {}

    async delete(id) {}
}

module.exports = new UserService();