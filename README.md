# WhatsApp Bot Professional 2026: Vendas Automáticas (Baileys + Mercado Pago)

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![MercadoPago](https://img.shields.io/badge/Mercado_Pago-009EE3?style=for-the-badge&logo=mercadopago&logoColor=white)
![Status](https://img.shields.io/badge/Status-Estável-green?style=for-the-badge)

Este repositório contém uma solução de **Checkout Automático via PIX** integrada ao WhatsApp. Atualizado para os protocolos de 2026, este bot transforma o teu WhatsApp numa máquina de vendas utilizando a biblioteca Baileys e a API do Mercado Pago.

---

## 📺 Tutorial no YouTube
Este projeto foi desenvolvido passo a passo no canal **CódigoPráticoOficial**.
👉 [Assista ao tutorial completo aqui](https://youtu.be/3NAFAzaAyzc)

---

## 🚀 Funcionalidades da Versão 2026
Diferente dos bots básicos de resposta, esta implementação profissional inclui:

* **Integração PIX Dinâmico:** Geração automática de pagamentos via API do Mercado Pago.
* **Gerador de QR Code Nativo:** Converte a string do PIX em imagem para facilitar o pagamento do cliente.
* **Gerenciamento de Multi-Sessão:** Persistência de autenticação que não cai ao reiniciar o servidor.
* **Segurança Estruturada:** Filtro de JIDs autorizados e suporte a variáveis de ambiente (`.env`).
* **Auto-Reconnect:** Lógica de tratamento de erros para quedas de ligação e expiração de sessão.

---

## 🛠️ Pré-requisitos
- Node.js 20.x ou superior
- Conta no Mercado Pago (para obter o `AccessToken`)
- Um número de WhatsApp (Recomendado número secundário para testes)

---

## 📦 Instalação e Configuração

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/whatsapp-bot-2026.git](https://github.com/seu-usuario/whatsapp-bot-2026.git)
    cd whatsapp-bot-2026
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um ficheiro `.env` na raiz do projeto e adicione:
    ```env
    MERCADOPAGO_ACCESS_TOKEN=teu_token_aqui
    ```

4.  **Inicie o bot:**
    ```bash
    npm start
    ```

5.  **Autenticação:**
    Escaneie o QR Code que aparecerá no terminal usando a função "Aparelhos Conectados" do seu WhatsApp.

---

## 🕹️ Como Testar
Após conectar, envie a palavra **"comprar"** para o bot. Ele irá:
1. Consultar a API do Mercado Pago.
2. Gerar um pagamento dinâmico.
3. Enviar a imagem do QR Code + o código "Copia e Cola".

---

## ⚖️ Aviso Legal
Este projeto foi criado para fins estritamente educacionais. O envio de mensagens em massa (SPAM) viola os Termos de Serviço do WhatsApp. O canal **CódigoPráticoOficial** não se responsabiliza por banimentos ou uso indevido desta ferramenta.

---

⭐ **Gostou do projeto?** Deixe uma estrela no repositório e inscreva-se no canal para mais conteúdos de programação prática!