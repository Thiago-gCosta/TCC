#include <WiFi.h>
#include <WebSocketsClient.h>
#include <ArduinoJson.h>
#include <ArduinoOTA.h>
#include <WiFiManager.h> 
#include <Preferences.h>

WebSocketsClient webSocket;
Preferences preferences;


char server_ip[40] = "192.168.2.108"; 
const int SERVER_PORT = 3000;
const char* SERVER_PATH = "/esp32";

const int GPIO_BRAILLE[6] = { 19, 14, 16, 17, 18, 13 };
const int NUM_BOTOES = 3;
const int PINO_BOTOES[NUM_BOTOES] = { 25, 26, 27 };

JsonDocument dadosDoc;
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
unsigned long travaGlobalBotoes = 0;

unsigned long tempoLeitura = 1000;
const unsigned long TEMPO_REPOUSO = 60000;
const unsigned long TEMPO_DEBOUNCE = 50;

bool deveSalvarConfig = false;

void salvarConfigCallback() {
    deveSalvarConfig = true;
}

void desligarCelula() {
    for (int i = 0; i < 6; i++) digitalWrite(GPIO_BRAILLE[i], LOW);
}

void executarCelula(JsonArray celula) {
    for (int i = 0; i < 6; i++) {
        int estado = celula[i];
        digitalWrite(GPIO_BRAILLE[i], estado == 1 ? HIGH : LOW);
    }
}

void finalizarTraducao() {
    desligarCelula();
    traducaoAtiva = false;
    repousoManual = false;
    indiceAtual = 0;
}

void entrarEmRepouso() {
    desligarCelula();
    repousoManual = true;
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

    executarCelula(dadosBraille[indiceAtual]);
    inicioCelula = millis();
    if (!modoAutomatico) inicioUsoManual = millis();
}

void processarTraducao() {
    if (!traducaoAtiva || !modoAutomatico || (millis() - inicioCelula < tempoLeitura)) return;
    desligarCelula();
    indiceAtual++;
    if (indiceAtual >= dadosBraille.size()) { finalizarTraducao(); return; }
    executarCelula(dadosBraille[indiceAtual]);
    inicioCelula = millis();
}

void processarRepousoManual() {
    if (!traducaoAtiva || modoAutomatico || repousoManual) return;
    if (millis() - inicioUsoManual >= TEMPO_REPOUSO) entrarEmRepouso();
}

bool isEspaco(JsonArray celula) {
    for (int i = 0; i < 6; i++) if (celula[i] == 1) return false;
    return true;
}

void avancarCelulaManual() {
    if (!traducaoAtiva || modoAutomatico) return;
    if (repousoManual) { sairDoRepouso(); return; }
    desligarCelula();
    indiceAtual++;
    if (indiceAtual >= dadosBraille.size()) { finalizarTraducao(); return; }
    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void voltarCelulaManual() {
    if (!traducaoAtiva || modoAutomatico) return;
    if (repousoManual) { sairDoRepouso(); return; }
    desligarCelula();
    if (indiceAtual > 0) indiceAtual--;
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
            indiceAtual++;
            break;
        }
    }
    executarCelula(dadosBraille[indiceAtual]);
    inicioUsoManual = millis();
}

void processarBotoes() {
    for (int i = 0; i < NUM_BOTOES; i++) {
        bool leitura = digitalRead(PINO_BOTOES[i]);
        if (leitura != ultimoEstadoLeitura[i]) ultimoDebounce[i] = millis();

        if ((millis() - ultimoDebounce[i]) >= TEMPO_DEBOUNCE) {
            if (leitura != estadoBotaoEstavel[i]) {
                estadoBotaoEstavel[i] = leitura;
                if (estadoBotaoEstavel[i] == LOW && (millis() - travaGlobalBotoes > 300)) {
                    if (i == 0) avancarCelulaManual();
                    else if (i == 1) voltarCelulaManual();
                    else if (i == 2) reiniciarPalavraManual();
                    travaGlobalBotoes = millis();
                }
            }
        }
        ultimoEstadoLeitura[i] = leitura;
    }
}

void processarMensagem(uint8_t* payload) {
    JsonDocument docTemp;
    if (deserializeJson(docTemp, payload) || strcmp(docTemp["tipo"], "braile") != 0) return;
    dadosDoc.clear();
    dadosDoc.set(docTemp);
    const char* modo = dadosDoc["modo"];
    unsigned long tempo = (strcmp(modo, "automatico") == 0) ? dadosDoc["tempo"].as<unsigned long>() : 1000;
    iniciarTraducao(modo, tempo);
}

void webSocketEvent(WStype_t type, uint8_t* payload, size_t length) {
    if (type == WStype_TEXT) processarMensagem(payload);
}

void setup() {
    Serial.begin(115200);
    for (int i = 0; i < 6; i++) {
        pinMode(GPIO_BRAILLE[i], OUTPUT);
        digitalWrite(GPIO_BRAILLE[i], LOW);
    }
    for (int i = 0; i < NUM_BOTOES; i++) pinMode(PINO_BOTOES[i], INPUT_PULLUP);

    // Recupera o último IP do servidor salvo na memória
    preferences.begin("cecode", false);
    String ipSalvo = preferences.getString("server_ip", "192.168.2.108");
    ipSalvo.toCharArray(server_ip, 40);

    WiFiManager wm;
    wm.setSaveConfigCallback(salvarConfigCallback);

    // Cria um campo extra na tela de configuração para digitar o IP do PC
    WiFiManagerParameter custom_ip("server", "IP do Computador (Servidor)", server_ip, 40);
    wm.addParameter(&custom_ip);

    // ATALHO DE EMERGÊNCIA: Se ligar o ESP32 segurando o botão do Pino 25,
    // ele apaga a rede antiga e abre o portal de configuração na hora!
    if (digitalRead(PINO_BOTOES[0]) == LOW) {
        wm.resetSettings();
        delay(1000);
    }

    // Tenta conectar. Se falhar, cria a rede "CECODE-CONFIG"
    if (!wm.autoConnect("CECODE-CONFIG")) {
        ESP.restart();
    }

    // Salva o novo IP digitado na memória permanente
    if (deveSalvarConfig) {
        strcpy(server_ip, custom_ip.getValue());
        preferences.putString("server_ip", server_ip);
    }
    preferences.end();

    ArduinoOTA.setHostname("CECODE-ESP32");
    ArduinoOTA.setPassword("cecode123"); // Senha do OTA já ativada
    ArduinoOTA.begin();

    webSocket.begin(server_ip, SERVER_PORT, SERVER_PATH);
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