import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { GoogleGenAI } from '@google/genai';
import fastq from 'fastq';

dotenv.config();

const app = express();
app.use(express.json());

const logFilePath = path.resolve(process.cwd(), 'whatsapp-debug.log');
function debugLog(...args) {
  const text = args.map(arg => (typeof arg === 'string' ? arg : JSON.stringify(arg, null, 2))).join(' ');
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${text}\n`;
  fs.appendFileSync(logFilePath, line);
  console.log(text);
}

const PORT = process.env.PORT || 3000;
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const WHATSAPP_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const WHATSAPP_TEXT_MAX_LENGTH = 4096;

// Inicializar cliente de Google Gen AI
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Gestión de sesiones en memoria
// Estructura de cada sesión: { step: 'NEW' | 'WAITING_FOR_NAME' | 'ACTIVE', name: string }
const sessions = new Map();

// Helper para enviar mensajes de texto a la API de WhatsApp
async function sendWhatsAppMessage(to, bodyText) {
  try {
    debugLog(`Enviando mensaje a WhatsApp (${to}): "${bodyText.substring(0, 60)}..."`);
    const resp = await axios.post(
      `https://graph.facebook.com/v20.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: to,
        type: 'text',
        text: {
          preview_url: false,
          body: bodyText,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
    debugLog(`Mensaje enviado con éxito a ${to}`);
    try {
      debugLog(`WhatsApp API respuesta: status=${resp.status} data=${JSON.stringify(resp.data)}`);
    } catch (e) {
      debugLog('No se pudo serializar la respuesta de WhatsApp.');
    }
    // Intentar registrar respuesta completa para diagnóstico
    // (nota: axios.post devuelve la respuesta si se asigna a una variable)
  } catch (err) {
    const errText = err.response
      ? `status=${err.response.status} data=${JSON.stringify(err.response.data)}`
      : err.message;
    debugLog(`Error al enviar mensaje a WhatsApp: ${errText}`);
    console.error('Error al enviar mensaje a WhatsApp:', errText);
    throw err;
  }
}

// Procesador de la cola (Worker)
// Aquí se procesan de forma secuencial y ordenada las peticiones en segundo plano
async function messageWorker(task) {
  const { from, userMessage } = task;
  debugLog(`[COLA] Procesando mensaje de ${from}: "${userMessage}"`);

  // Inicializar sesión si no existe
  if (!sessions.has(from)) {
    sessions.set(from, { step: 'NEW', name: '' });
  }

  const session = sessions.get(from);

  try {
    // FLUJO 1: Nuevo contacto - Preguntar nombre
    if (session.step === 'NEW') {
      session.step = 'WAITING_FOR_NAME';
      sessions.set(from, session);
      
      const greetingText = '¡Hola! 👋 Gracias por escribir. Soy un asistente automático con inteligencia artificial. ¿Cómo te llamas para poder darte una mejor atención personalizada?';
      await sendWhatsAppMessage(from, greetingText);
      return;
    }

    // FLUJO 2: Esperando el nombre del cliente
    if (session.step === 'WAITING_FOR_NAME') {
      const name = userMessage.trim();
      session.name = name;
      session.step = 'ACTIVE';
      sessions.set(from, session);

      const welcomeText = `¡Mucho gusto, ${name}! 😊 ¿En qué te puedo colaborar el día de hoy?`;
      await sendWhatsAppMessage(from, welcomeText);
      return;
    }

    // FLUJO 3: Conversación activa con Gemini (Personalizada con su nombre)
    if (session.step === 'ACTIVE') {
      let aiResponseText = 'Lo siento, no pude procesar tu mensaje en este momento.';
      try {
        const aiResult = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: userMessage,
          config: {
            systemInstruction: `Eres un asistente útil y amable integrado en WhatsApp. Te estás comunicando con ${session.name}. Dirígete a él/ella de forma personalizada por su nombre de forma natural en tus respuestas. Mantén un tono amigable, claro y conciso.`,
          }
        });
        aiResponseText = aiResult.text || aiResponseText;

        if (aiResponseText.length > WHATSAPP_TEXT_MAX_LENGTH) {
          console.warn(`Respuesta demasiado larga. Recortando a ${WHATSAPP_TEXT_MAX_LENGTH}.`);
          aiResponseText = aiResponseText.slice(0, WHATSAPP_TEXT_MAX_LENGTH - 3) + '...';
        }
      } catch (geminiError) {
        console.error('Error al llamar a la API de Gemini:', geminiError.message);
      }

      await sendWhatsAppMessage(from, aiResponseText);
    }
  } catch (error) {
    console.error(`[COLA - ERROR] Error procesando tarea para ${from}:`, error.message);
  }
}

// Inicializar cola con un límite de 5 tareas concurrentes simultáneas
// Permite recibir decenas de peticiones a la vez sin saturar las conexiones
const queue = fastq.promise(messageWorker, 5);

// Ruta de verificación para Meta/WhatsApp
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === WHATSAPP_VERIFY_TOKEN) {
      console.log('¡Webhook verificado con éxito!');
      return res.status(200).send(challenge);
    } else {
      console.error('Fallo en la verificación del webhook. Token incorrecto.');
      return res.sendStatus(403);
    }
  }
  return res.sendStatus(400);
});

// Ruta receptora de mensajes
app.post('/webhook', async (req, res) => {
  // Respondemos 200 OK inmediatamente para evitar timeouts en Meta
  res.status(200).send('EVENT_RECEIVED');

  try {
    const body = req.body;

    // Verificar si el evento proviene de una suscripción de WhatsApp
    if (body.object === 'whatsapp_business_account') {
      if (
        body.entry &&
        body.entry[0].changes &&
        body.entry[0].changes[0].value.messages &&
        body.entry[0].changes[0].value.messages[0]
      ) {
        const messageVal = body.entry[0].changes[0].value.messages[0];
        const from = messageVal.from;
        const messageType = messageVal.type;

        // Solo procesamos mensajes de texto
        if (messageType === 'text') {
          const userMessage = messageVal.text.body;
          
          // Encolamos la petición inmediatamente para procesamiento en segundo plano
          // Esto permite que el servidor reciba decenas de mensajes concurrentemente
          debugLog(`[WEBHOOK] Encolando mensaje de ${from}`);
          queue.push({ from, userMessage }).catch(err => {
            console.error('Error al agregar a la cola:', err);
          });
        }
      }
    }
  } catch (error) {
    console.error('Error procesando webhook:', error.message);
  }
});

// Ruta base informativa
app.get('/', (req, res) => {
  res.send('Servidor Webhook de WhatsApp AI con Cola de Concurrencia y Saludo Personalizado activo. 🤖🚀');
});

app.get('/debug', (req, res) => {
  try {
    const logContent = fs.readFileSync(logFilePath, 'utf8');
    res.type('text/plain').send(logContent);
  } catch (err) {
    res.status(500).send('No se puede leer el log de debug.');
  }
});

app.listen(PORT, () => {
  debugLog(`Servidor escuchando en el puerto ${PORT}`);
});
