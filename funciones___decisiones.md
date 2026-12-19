# MotoBlue – Funcionalidades y decisiones del proyecto

## 1. Descripción general

**MotoBlue** es un prototipo de atención al cliente para un concesionario de motocicletas ubicado en Medellín, Colombia.

Su asistente virtual, llamado **BlueBot**, utiliza inteligencia artificial para orientar a los clientes sobre motocicletas, precios, financiación, servicios, garantías y sedes del concesionario.

El objetivo principal es ofrecer una experiencia de atención rápida, intuitiva y accesible mediante una interfaz de conversación.

## 2. Funcionalidades implementadas

### 2.1. Asistente virtual BlueBot
- Chat de atención al cliente mediante inteligencia artificial.
- Generación de respuestas a partir de las preguntas del usuario.
- Presentación de mensajes dentro de una interfaz conversacional.
- Identificación del asistente mediante el nombre BlueBot.
- Indicador visual de disponibilidad del asistente.

### 2.2. Consultas sobre motocicletas
- Presentación de motocicletas de diferentes cilindradas.
- Visualización de marcas y modelos reales.
- Información demostrativa sobre características, precios y categorías.
- Imágenes ilustrativas de motocicletas.

### 2.3. Preguntas sugeridas
La interfaz incluye accesos rápidos para facilitar las consultas más frecuentes:

- Motocicletas disponibles.
- Opciones de financiación.
- Precios de motocicletas.
- Nuestras sedes.
- Servicios y garantías.

### 2.4. Fuentes de información
- Presentación de referencias documentales utilizadas para respaldar las respuestas.
- Identificación de respuestas generadas mediante OpenRouter.
- Indicación cuando la información no puede verificarse con los registros locales.
- Diferenciación entre información demostrativa e información comercial confirmada.

### 2.5. Atención humana
- Botón para contactar con un asesor.
- Derivación de consultas delicadas a atención humana.
- Mensajes de orientación cuando el asistente no puede resolver una solicitud.

### 2.6. Protección de datos y seguridad
- Detección de consultas que requieren intervención humana.
- Protección de información personal antes de enviar preguntas al modelo.
- Evitar el envío de determinadas consultas delicadas al proveedor de inteligencia artificial.
- Advertencia visible sobre las limitaciones de las respuestas generadas por IA.

### 2.7. Estados de conversación
Se contemplan diferentes estados para la interacción:

- **Estado inicial:** presentación del asistente y preguntas sugeridas.
- **Estado de carga:** indicador visual mientras se genera una respuesta.
- **Estado de respuesta:** presentación del mensaje y sus fuentes.
- **Estado de error:** notificación cuando el modelo no puede generar una respuesta o no se puede verificar la información.

## 3. Decisiones de diseño y desarrollo

### 3.1. Identidad visual

Se eligió una estética automotriz premium, inspirada en concesionarios modernos de motocicletas.

Características principales:
- Interfaz oscura.
- Detalles en azul eléctrico.
- Tipografía moderna y legible.
- Fotografías de motocicletas.
- Distribución a pantalla completa, priorizando el chatbot.

### 3.2. Experiencia de usuario

Se decidió que el chatbot fuera el elemento central de la aplicación, evitando que el usuario tuviera que navegar por múltiples páginas para recibir atención.

Se incorporaron preguntas sugeridas, mensajes de advertencia y accesos directos a atención humana.

### 3.3. Inteligencia artificial

Se seleccionó el modelo **LFM3-1.7B de Liquid**, mediante la plataforma OpenRouter.

Identificador del modelo:

`liquid/lfm-3.1.7b`

Se utilizó la variante gratuita disponible durante el desarrollo.

La integración permite enviar consultas al modelo y presentar las respuestas dentro de la interfaz de BlueBot.

### 3.4. Gestión de credenciales

Se configuró la variable secreta `OPENROUTER_API_KEY` mediante el mecanismo seguro de configuración de Lovable.

La clave no debe almacenarse directamente en el código frontend ni publicarse en GitHub.

### 3.5. Fuentes y validación de información

Se incorporó una lógica de consulta y validación de información local para reducir respuestas no respaldadas.

Se decidió priorizar la confiabilidad sobre la generación de respuestas cuando no existe información suficiente.

### 3.6. Datos demostrativos

Los precios, motocicletas, condiciones comerciales y demás información del concesionario se utilizan con fines demostrativos.

No representan necesariamente inventario, ofertas o condiciones comerciales reales.

## 4. Tecnologías y herramientas utilizadas

| Tecnología / herramienta | Uso |
|---|---|
| HTML | Estructura de la interfaz |
| CSS | Presentación y diseño visual |
| JavaScript / TypeScript | Lógica e interacción de la aplicación |
| Lovable | Construcción y desarrollo del prototipo |
| OpenRouter | Plataforma de conexión con modelos de IA |
| Liquid LFM3-1.7B | Modelo de lenguaje seleccionado |
| GitHub | Control de versiones y almacenamiento del código fuente |

## 5. Pruebas realizadas

Durante el desarrollo se realizaron pruebas de funcionamiento para verificar:

1. La conexión entre la aplicación y OpenRouter.
2. La generación de respuestas mediante el modelo seleccionado.
3. La presentación de motocicletas y datos demostrativos.
4. La visualización de fuentes de información.
5. La detección de consultas delicadas.
6. La derivación de solicitudes a un asesor humano.
7. El comportamiento del chatbot cuando no puede verificar una respuesta.

Se reportaron 36 pruebas automatizadas durante una etapa de desarrollo, además de comprobaciones de compilación sin errores.

## 6. Limitaciones identificadas

- El proyecto corresponde a un prototipo frontend con integración de inteligencia artificial.
- Los datos comerciales son demostrativos y no están conectados a un inventario real.
- No existe un sistema real de reservas, compras ni pagos.
- La financiación es informativa y no representa una aprobación crediticia.
- La validación de fuentes locales puede restringir algunas preguntas generales.
- La disponibilidad del modelo gratuito depende de las condiciones del proveedor.
- Algunas pruebas visuales y de desconexión quedaron pendientes.

## 7. Conclusión

MotoBlue demuestra la aplicación de inteligencia artificial en un escenario de atención al cliente para un concesionario de motocicletas.

Mediante BlueBot se integraron elementos de conversación, generación de respuestas, presentación de fuentes, protección de datos y derivación a atención humana.

El proyecto constituye una base para desarrollar posteriormente una solución más completa, incorporando inventario real, servicios comerciales y una base documental más amplia para mejorar la precisión de las respuestas.

**MotoBlue – El camino es tuyo.**