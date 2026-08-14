# API de Autenticación — Registro e Inicio de Sesión

Evidencia **GA7-220501096-AA5-EV02**. API REST construida con **Node.js**, **Express** y **MongoDB**, continuación de la evidencia AA5-EV01 (frontend simulado).

## Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- bcryptjs (hash de contraseñas)
- dotenv (variables de entorno)
- cors

## Estructura del proyecto

```
auth-api/
├── src/
│   ├── server.js              # punto de entrada
│   ├── config/db.js           # conexión a MongoDB
│   ├── models/Usuario.js      # esquema Mongoose
│   ├── controllers/authController.js  # lógica de registro y login
│   ├── routes/authRoutes.js   # definición de endpoints
│   └── middlewares/errorHandler.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Instalación

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` a `.env` y ajustar la cadena de conexión a MongoDB:
   ```bash
   cp .env.example .env
   ```
3. Tener MongoDB corriendo localmente (por ejemplo con MongoDB Community Server o XAMPP con MongoDB) o usar un clúster de MongoDB Atlas.

## Ejecución

```bash
npm run dev     # con nodemon, reinicia automáticamente
# o
npm start       # ejecución simple con node
```

La API queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Endpoint             | Descripción                          |
|--------|-----------------------|---------------------------------------|
| POST   | `/api/auth/register`  | Registra un nuevo usuario             |
| POST   | `/api/auth/login`     | Inicia sesión con usuario y contraseña|

Ver detalle completo de cada endpoint, parámetros y respuestas en el archivo `ENDPOINTS.md`.

## Testing con Postman

1. Instalar Postman desde https://www.postman.com/downloads/
2. Importar la colección `Auth_API.postman_collection.json` incluida en este proyecto (Postman → Import → seleccionar el archivo).
3. Con la API corriendo (`npm run dev`), ejecutar cada request de la colección:
   - **Registro - Exitoso**
   - **Registro - Usuario duplicado**
   - **Login - Exitoso**
   - **Login - Credenciales incorrectas**
4. Verificar que el código de estado y el cuerpo de la respuesta correspondan a lo esperado (ver `ENDPOINTS.md`).
5. Grabar el video de la evidencia mostrando este proceso paso a paso y guardar los pantallazos correspondientes.

## Control de versiones

El proyecto se maneja bajo Git siguiendo el estándar **Conventional Commits** (`feat:`, `fix:`, `docs:`, etc.), en continuidad con las evidencias anteriores del proceso formativo.
