import 'dotenv/config';
import { Boom } from '@hapi/boom';
import qrcode from 'qrcode-terminal';
import axios from 'axios';
import pino from 'pino';
import { useMultiFileAuthState, makeWASocket, DisconnectReason, fetchLatestBaileysVersion, Browsers } from '@whiskeysockets/baileys';
import fs from 'fs';
import { MercadoPagoConfig, Payment } from 'mercadopago';
import QRCode from 'qrcode';

const allowedSenders = ['554199999999@s.whatsapp.net'];
const AUTH_FOLDER = 'auth_info_baileys';

const client = new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN });
const payment = new Payment(client);

async function startBot() {
    const {version, isLatest} = await fetchLatestBaileysVersion();
    const { state, saveCreds } = await useMultiFileAuthState(AUTH_FOLDER);

    console.log(`Usando WA versão ${version.join('.')}, is latest: ${isLatest}`);

    const sock = makeWASocket({
        version,
        auth: state,
        logger: pino({ level: 'silent' }),
        browser: Browsers.macOS('Desktop'),
        printQRInTerminal: false,
        markOnLine: true,
        shouldSyncHistoryMessage: () => false
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log('Escaneie o Qr Code:');
            qrcode.generate(qr, {small: true});
        }

        if (connection === 'close') {
            const statusCode = (lastDisconnect.error instanceof Boom)?.output?.statusCode;
            const shouldReconnect = statusCode !== DisconnectReason.loggedOut;

            console.log('Conexão fechada.Tentando Reconectar');

            if (statusCode === DisconnectReason.loggedOut) {
                fs.rmSync(AUTH_FOLDER, { recursive: true, force: true })
            }

            if (shouldReconnect) {
                setTimeout(() => startBot(), 3000);
            }

        } else if(connection === 'open') {
            console.log('Bot Conectado com Sucesso');
        }
    });

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0];

        let key = msg.key.remoteJid;
        if (!key.includes('@s.whatsapp.net')) {
            key = msg.key.remoteJidAlt;
        }

        if (
            !msg.message || 
            (msg.key.fromMe && !allowedSenders.includes(key))
        ) {
            return;
        }

        const sender = key;
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text;

        if (!allowedSenders.includes(sender) || !text) {
            return;
        }

        if (text?.toLowerCase() === 'comprar') {
            await sock.sendMessage(sender, { text: "🔄 Gerando seu PIX de R$ 10,00... Aguarde." });

            try {
                const payData = {
                    body: {
                        transaction_amount: 10.00,
                        description: 'Produto Digital - Código Prático',
                        payment_method_id: 'pix',
                        payer: { email: 'contato@codigopratico.com.br' }
                    }
                };

                const res = await payment.create(payData);
                const pixCopyPaste = res.point_of_interaction.transaction_data.qr_code;
                const paymentId = res?.id;

                const generatedQr = await generateQrCode(pixCopyPaste);

                await sock.sendMessage(sender, { 
                    image: generatedQr, 
                    caption: "✅ *PIX GERADO!*\n\nEscaneie a imagem acima ou use o código 'Copia e Cola' que enviarei abaixo." 
                });

                await sock.sendMessage(sender, { 
                    text: `Copie e cole o código abaixo no seu banco:\n\n${pixCopyPaste}` 
                });

                await sock.sendMessage(sender, { text: "Após pagar, o sistema liberará seu acesso automaticamente." });

            } catch (err) {
                console.error(err);
                await sock.sendMessage(sender, { text: "❌ Erro ao gerar pagamento. Tente mais tarde." });
            }
        }
    });

    /**
     * Generates a QR CODE image with value
     * @param {string} value 
     */
    async function generateQrCode(value = '') {
        try {
            const qrBuffer = await QRCode.toBuffer(value, {
                margin: 2,
                width: 400
            });

            return qrBuffer;

        } catch (err) {
            console.error("Erro ao gerar imagem do QR Code:", err);
        }
    }
}

startBot();
