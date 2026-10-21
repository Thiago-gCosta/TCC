const WebSocket = require("ws");

let esp32 = null;

function iniciarWebSocket(server) {
    const wss = new WebSocket.Server({
        server,
        path: "/esp32"
    });

    console.log("Servidor WebSocket iniciado na rota /esp32.");

    wss.on("connection", (socket) => {
        console.log("--- NOVA CONEXÃO: ESP32 CONECTADO ---");
        
        // Guarda o socket do ESP32
        esp32 = socket;

        socket.on("message", (message) => {
            console.log(`[ESP32] Mensagem recebida: ${message.toString()}`);
        });

        socket.on("close", () => {
            console.log("--- AVISO: ESP32 DESCONECTADO ---");
            if (esp32 === socket) {
                esp32 = null;
            }
        });

        socket.on("error", (error) => {
            console.error(`[WebSocket Erro] ${error.message}`);
        });
    });
}

function enviarParaESP32(dados) {
    if (!esp32 || esp32.readyState !== WebSocket.OPEN) {
        console.warn("[WebSocket] Falha no envio: ESP32 não está conectado.");
        return {
            enviado: false,
            conectado: false,
            mensagem: "ESP32 não conectado."
        };
    }

    try {
        esp32.send(JSON.stringify(dados));
        console.log("[WebSocket] Dados enviados com sucesso para o ESP32.");
        
        return {
            enviado: true,
            conectado: true,
            mensagem: "Dados enviados ao ESP32."
        };
    } catch (error) {
        console.error(`[WebSocket Erro no Envio] ${error.message}`);
        return {
            enviado: false,
            conectado: true,
            mensagem: "Erro ao enviar dados para o ESP32."
        };
    }
}

module.exports = {
    iniciarWebSocket,
    enviarParaESP32
};