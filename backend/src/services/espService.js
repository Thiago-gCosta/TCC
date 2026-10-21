const { enviarParaESP32 } = require("../websocket/websocketServer");

class EspService {
    async enviar(dadosESP, modo, velocidadeLeitura) {
        console.log("--- PREPARANDO ENVIO PARA ESP32 ---");
        console.log(`[Modo]: ${modo} | [Velocidade]: ${modo === "automatico" ? velocidadeLeitura + " ms" : "Manual"}`);

        const dados = {
            tipo: "braile",
            modo,
            dados: dadosESP
        };

        // O tempo só é enviado no modo automático
        if (modo === "automatico") {
            dados.tempo = velocidadeLeitura;
        }

        const resultado = enviarParaESP32(dados);

        console.log("[EspService] Resultado do envio:", resultado);

        return resultado;
    }
}

module.exports = new EspService();