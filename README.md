# WhatsApp AI Bot con Gemini - Guía de Configuración

Este proyecto implementa un servidor de webhook utilizando Express.js que recibe mensajes de WhatsApp Cloud API, los procesa con la Inteligencia Artificial de Gemini (de Google) y responde automáticamente.

## Paso 1: Configurar las Variables de Entorno

1. Crea un archivo `.env` en la raíz de este proyecto (puedes duplicar `.env.example`).
2. Obtén una clave de API de Gemini en [Google AI Studio](https://aistudio.google.com/) y colócala en `GEMINI_API_KEY`.
3. Crea una aplicación de desarrollador en [Meta for Developers](https://developers.facebook.com/):
   - Agrega el producto **WhatsApp** a tu aplicación.
   - Copia el **Token de acceso temporal** (o permanente) y colócalo en `WHATSAPP_ACCESS_TOKEN`.
   - Copia el **Identificador de número de teléfono** (Phone Number ID) y colócalo en `WHATSAPP_PHONE_NUMBER_ID`.
   - Elige una frase de contraseña única y colócala en `WHATSAPP_VERIFY_TOKEN`.

---

## Paso 2: Iniciar el Servidor Local

1. Instala las dependencias (si no se han instalado automáticamente):
   ```bash
   npm install
   ```
2. Inicia el servidor:
   ```bash
   npm start
   ```
El servidor se ejecutará de forma predeterminada en `http://localhost:3000`.

---

## Paso 3: Exponer el Webhook con HTTPS (ngrok)

WhatsApp requiere que la URL de tu webhook sea pública y use el protocolo `HTTPS`. Para desarrollo local, puedes usar **ngrok**:

1. Descarga e instala [ngrok](https://ngrok.com/).
2. Expón tu puerto 3000:
   ```bash
   ngrok http 3000
   ```
3. Copia la URL HTTPS que ngrok te proporcione (por ejemplo, `https://xxxx-xx-xx-xx.ngrok-free.app`).

---

## Paso 4: Configurar el Webhook en Meta

1. Ve al panel de control de tu aplicación en Meta -> **WhatsApp** -> **Configuración**.
2. En la sección de **Webhooks**, haz clic en **Editar**.
3. En **URL de devolución de llamada** (Callback URL), ingresa la URL de ngrok agregando `/webhook` al final. Ejemplo:
   `https://xxxx-xx-xx-xx.ngrok-free.app/webhook`
4. En **Token de verificación**, ingresa el mismo valor que pusiste en `WHATSAPP_VERIFY_TOKEN` en tu archivo `.env`.
5. Haz clic en **Verificar y guardar**.
6. En la misma página, dentro de **Campos de webhook**, busca **messages** y haz clic en **Suscribirse**.

¡Listo! Envía un mensaje de texto desde cualquier teléfono al número de prueba asignado por Meta en tu panel y tu bot inteligente te responderá automáticamente.
