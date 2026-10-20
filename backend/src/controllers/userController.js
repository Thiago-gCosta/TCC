const userService = require("../services/userService");
const {
    validateConfiguracao
} = require("../validators/configuracaoValidator");

class UserController {
    async create(req, res, next) {
        try {
            const resultado = await userService.create(
                req.body
            );

            return res.status(201).json(resultado);
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {

    }

    async findById(req, res, next) {

    }

    async update(req, res, next) {

    }

    async delete(req, res, next) {

    }

    async me(req, res, next) {
        try {
            const usuario = await userService.me(
                req.user.id
            );

            return res.status(200).json(usuario);
        } catch (error) {
            next(error);
        }
    }

    async atualizarConfiguracao(req, res, next) {
        try {
            const dados = validateConfiguracao(
                req.body
            );

            const configuracao =
                await userService.atualizarConfiguracao(
                    req.user.id,
                    dados
                );

            return res.status(200).json({
                message: "Configuração atualizada com sucesso.",
                configuracao
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();