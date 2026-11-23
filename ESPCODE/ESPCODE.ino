#include <WiFi.h>
#include <WebSocketsClient.h>
#include <ArduinoJson.h>
#include <ArduinoOTA.h>

const char* SSID = "VETORIAL_49";
const char* SENHA = "18434957";
const char* SERVER_IP = "192.168.2.100"; // Confirme se o IP é este
const int SERVER_PORT = 3000;
const char* SERVER_PATH = "/esp32";

WebSocketsClient webSocket;

const int GPIO_BRAILLE[6] = { 19, 14, 16, 17, 18, 13 };

// Pinos dos Botões (0: Avançar, 1: Voltar, 2: Reiniciar Palavra)
const int NUM_BOTOES = 3;
const int PINO_BOTOES[NUM_BOTOES] = { 25, 26, 27 };

JsonDocument dadosDoc; // Agora armazena permanentemente os dados
JsonArray dadosBraille;

int indiceAtual = 0;
bool traducaoAtiva = false;
bool modoAutomatico = false;
bool repousoManual = false;

unsigned long inicioCelula = 0;
unsigned long inicioUsoManual = 0;

unsigned long ultimoDebounce[NUM_BOTOES] = { 0, 0, 0 };
bool estadoBotaoEstavel[NUM_BOTOES] = { HIGH, HIGH, HIGH };
bool ultimoEstadoLeitura[NUM_BOTOES] = { HIGH, HIGH, HIGH };

// Trava anti-curto para isolar os pinos colados
unsigned long travaGlobalBotoes = 0; 

unsigned long tempoLeitura = 1000;
const unsigned long TEMPO_REPOUSO = 60000;
const unsigned long TEMPO_DEBOUNCE = 50;

void desligarCelula() {
    for (int i = 0; i < 6; i++) {
        digitalWrite(GPIO_BRAILLE[i], LOW);
    }
}

void executarCelula(JsonArray celula) {
    Serial.println();
    Serial.print("Executando célula ");
    Serial.println(indiceAtual + 1);

    for (int i = 0; i < 6; i++) {
        int estado = celula[i];
        digitalWrite(GPIO_BRAILLE[i], estado == 1 ? HIGH : LOW);
        Serial.print("GPIO ");
        Serial.print(GPIO_BRAILLE[i]);
        Serial.print(" -> ");
        Serial.println(estado == 1 ? "ON" : "OFF");
    }
}

void finalizarTraducao() {
    desligarCelula();
    traducaoAtiva = false;
    repousoManual = false;
    indiceAtual = 0;
    Serial.println("TRADUÇÃO FINALIZADA");
}

void entrarEmRepouso() {
    desligarCelula();
    repousoManual = true;
    Serial.println("MODO DE REPOUSO");
}

void sairDoRepouso() {
    repousoManual = false;
    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void iniciarTraducao(const char* modo, unsigned long tempo) {
    dadosBraille = dadosDoc["dados"].as<JsonArray>();
    if (dadosBraille.isNull() || (strcmp(modo, "automatico") != 0 && strcmp(modo, "manual") != 0)) return;

    indiceAtual = 0;
    modoAutomatico = strcmp(modo, "automatico") == 0;
    tempoLeitura = tempo;
    traducaoAtiva = true;
    repousoManual = false;

    Serial.println("NOVA TRADUÇÃO");
    executarCelula(dadosBraille[indiceAtual]);
    inicioCelula = millis();
    if (!modoAutomatico) inicioUsoManual = millis();
}

void processarTraducao() {
    if (!traducaoAtiva || !modoAutomatico || (millis() - inicioCelula < tempoLeitura)) return;

    desligarCelula();
    indiceAtual++;

    if (indiceAtual >= dadosBraille.size()) {
        finalizarTraducao();
        return;
    }

    executarCelula(dadosBraille[indiceAtual]);
    inicioCelula = millis();
}

void processarRepousoManual() {
    if (!traducaoAtiva || modoAutomatico || repousoManual) return;

    if (millis() - inicioUsoManual >= TEMPO_REPOUSO) {
        entrarEmRepouso();
    }
}

bool isEspaco(JsonArray celula) {
    for (int i = 0; i < 6; i++) {
        if (celula[i] == 1) return false;
    }
    return true;
}

void avancarCelulaManual() {
    if (!traducaoAtiva || modoAutomatico) return;
    if (repousoManual) { sairDoRepouso(); return; }

    desligarCelula();
    indiceAtual++;

    if (indiceAtual >= dadosBraille.size()) {
        finalizarTraducao();
        return;
    }

    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void voltarCelulaManual() {
    if (!traducaoAtiva || modoAutomatico) return;
    if (repousoManual) { sairDoRepouso(); return; }

    desligarCelula();
    if (indiceAtual > 0) {
        indiceAtual--;
    }

    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void reiniciarPalavraManual() {
    if (!traducaoAtiva || modoAutomatico) return;
    if (repousoManual) { sairDoRepouso(); return; }

    desligarCelula();

    while (indiceAtual > 0) {
        indiceAtual--;
        if (isEspaco(dadosBraille[indiceAtual])) {
            indiceAtual++; // Avança um para ficar na primeira letra
            break;
        }
    }

    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void processarBotoes() {
    for (int i = 0; i < NUM_BOTOES; i++) {
        bool leitura = digitalRead(PINO_BOTOES[i]);

        if (leitura != ultimoEstadoLeitura[i]) {
            ultimoDebounce[i] = millis();
        }

        if ((millis() - ultimoDebounce[i]) >= TEMPO_DEBOUNCE) {
            if (leitura != estadoBotaoEstavel[i]) {
                estadoBotaoEstavel[i] = leitura;

                // Se o botão foi pressionado (LOW)
                if (estadoBotaoEstavel[i] == LOW) {
                    
                    // TRAVA DE EXCLUSIVIDADE MÚTUA (Ignora curtos físicos nos pinos vizinhos)
                    if (millis() - travaGlobalBotoes > 300) {
                        
                        if (i == 0) avancarCelulaManual();       // Pino 25
                        else if (i == 1) voltarCelulaManual();   // Pino 26
                        else if (i == 2) reiniciarPalavraManual(); // Pino 27
                        
                        travaGlobalBotoes = millis(); // Bloqueia todos os outros botões por 300ms
                    }
                }
            }
        }
        ultimoEstadoLeitura[i] = leitura;
    }
}

void processarMensagem(uint8_t* payload) {
    JsonDocument docTemp;
    DeserializationError erro = deserializeJson(docTemp, payload);
    if (erro || strcmp(docTemp["tipo"], "braile") != 0) return;

    // Alojamento seguro: faz uma cópia profunda para a memória global não evaporar
    dadosDoc.clear();
    dadosDoc.set(docTemp);

    const char* modo = dadosDoc["modo"];
    unsigned long tempo = (strcmp(modo, "automatico") == 0) ? dadosDoc["tempo"].as<unsigned long>() : 1000;
    
    iniciarTraducao(modo, tempo);
}

void webSocketEvent(WStype_t type, uint8_t* payload, size_t length) {
    switch (type) {
        case WStype_CONNECTED:
            Serial.println("ESP32 conectado ao backend!");
            break;
        case WStype_TEXT:
            processarMensagem(payload);
            break;
        default:
            break;
    }
}

void setup() {
    Serial.begin(115200);

    for (int i = 0; i < 6; i++) {
        pinMode(GPIO_BRAILLE[i], OUTPUT);
        digitalWrite(GPIO_BRAILLE[i], LOW);
    }

    for (int i = 0; i < NUM_BOTOES; i++) {
        pinMode(PINO_BOTOES[i], INPUT_PULLUP);
    }

    WiFi.begin(SSID, SENHA);
    while (WiFi.status() != WL_CONNECTED) { delay(500); }

    ArduinoOTA.setHostname("CECODE-ESP32");
    ArduinoOTA.setPassword("cecode123");
    ArduinoOTA.begin();

    webSocket.begin(SERVER_IP, SERVER_PORT, SERVER_PATH);
    webSocket.onEvent(webSocketEvent);
    webSocket.setReconnectInterval(5000);
}

void loop() {
    ArduinoOTA.handle();
    webSocket.loop();
    processarTraducao();
    processarRepousoManual();
    processarBotoes();
}