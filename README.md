# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## BlueBot y OpenRouter

La interfaz existente llama a `askBlueBot` (`src/lib/bluebot.functions.ts`) mediante `useServerFn` y `useMutation`. La función de servidor valida la entrada y llama a `generateBlueBotAnswer` (`src/lib/bluebot.server.ts`), que utiliza el SDK oficial `@openrouter/sdk`. No requiere habilitar Lovable Cloud: no almacena conversaciones ni añade cuentas.

### Secreto

Crea una clave en https://openrouter.ai/settings/keys y guárdala como `OPENROUTER_API_KEY` en el formulario seguro de Lovable o en Project Settings → Secrets. No la pegues en el chat, el código ni un archivo público. El servidor lee el secreto al recibir cada solicitud. La vista previa dispone del secreto guardado; publica nuevamente para que la versión publicada lo reciba.

### Modelo y fuentes

El servidor fija `liquid/lfm-3-1.7b:free`, deshabilita alternativas y reintentos automáticos y rechaza campos adicionales, como un modelo enviado desde el navegador. Una respuesta de OpenRouter puede reportar el identificador base `liquid/lfm-3-1.7b`; el modelo solicitado sigue siendo exclusivamente la ruta gratuita. Abre «Ver modelo» y compara el ID de respuesta con la actividad de tu cuenta de OpenRouter para comprobarlo.

La base local `src/lib/bluebot.ts` se conserva. Las fuentes y fichas de motocicletas se seleccionan localmente, no por el modelo. No hay RAG documental. Los datos comerciales continúan siendo ejemplos. Los mensajes sensibles se bloquean antes de la llamada, también en el servidor. El historial permanece en memoria de React y se envían como máximo 12 mensajes de contexto filtrados. Liquid advierte en la ficha del modelo que las consultas y respuestas pueden conservarse para entrenamiento: no envíes información privada.

### Comprobaciones

- Vacío: pulsa «Nueva conversación»; verás la bienvenida y las preguntas sugeridas.
- Carga: pregunta por Yamaha MT-03; mientras espera a OpenRouter se muestra «BlueBot está pensando...».
- Respuesta: abre «Ver fuente» y «Ver modelo» para revisar el registro local y el ID de respuesta.
- Error de conexión: en las herramientas de red del navegador, cambia a modo sin conexión después de abrir la app y envía una pregunta. Vuelve a conectar y reintenta. No se modifica ninguna clave real para esta prueba.
- Protección: escribe «Tengo una reclamación»; se deriva a un asesor sin enviar la consulta a OpenRouter.
- Errores 401/403, 404, 429, 503, salida vacía, modelo inesperado y falta de clave se cubren con pruebas simuladas en `src/lib/bluebot-ai.test.ts`. Ejecuta `bun run test --maxWorkers=2`.

No se realizan reservas y el número de contacto sigue siendo ficticio hasta que MotoBlue confirme el oficial.
