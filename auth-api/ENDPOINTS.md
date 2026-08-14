# Endpoints de la API — Evidencia GA7-220501096-AA5-EV02

**Base URL (entorno local):** `http://localhost:3000`

---

## 1. Registrar usuario

- **Método:** `POST`
- **Endpoint:** `/api/auth/register`
- **Descripción:** Crea un nuevo usuario en la base de datos.

**Headers**
```
Content-Type: application/json
```

**Body (JSON)**
```json
{
  "usuario": "jhon.w",
  "password": "123456"
}
```

**Respuesta 201 — Registro exitoso**
```json
{
  "status": "success",
  "message": "Registro guardado correctamente.",
  "data": {
    "usuario": "jhon.w",
    "creado": "2026-08-12T15:30:00.000Z"
  }
}
```

**Respuesta 409 — Usuario ya existe**
```json
{
  "status": "error",
  "message": "El usuario ya se encuentra registrado."
}
```

**Respuesta 400 — Datos incompletos o contraseña muy corta**
```json
{
  "status": "error",
  "message": "Usuario y contrasena son obligatorios."
}
```

---

## 2. Iniciar sesión

- **Método:** `POST`
- **Endpoint:** `/api/auth/login`
- **Descripción:** Valida las credenciales de un usuario existente.

**Headers**
```
Content-Type: application/json
```

**Body (JSON)**
```json
{
  "usuario": "jhon.w",
  "password": "123456"
}
```

**Respuesta 200 — Autenticación satisfactoria**
```json
{
  "status": "success",
  "message": "Autenticacion satisfactoria.",
  "data": { "usuario": "jhon.w" }
}
```

**Respuesta 401 — Error en la autenticación**
```json
{
  "status": "error",
  "message": "Error en la autenticacion: usuario o contrasena incorrectos."
}
```

---

## 3. Listar usuarios registrados

- **Método:** `GET`
- **Endpoint:** `/api/auth/usuarios`
- **Descripción:** Devuelve todos los usuarios registrados en la base de datos (sin exponer la contraseña). Se usa para verificar que el registro efectivamente persiste los datos en MongoDB.

**Respuesta 200**
```json
{
  "status": "success",
  "message": "Se encontraron 1 usuario(s) registrado(s).",
  "data": [
    {
      "_id": "66b1f0...",
      "usuario": "jhon.w",
      "createdAt": "2026-08-12T15:30:00.000Z",
      "updatedAt": "2026-08-12T15:30:00.000Z"
    }
  ]
}
```

---

## 4. Ruta de verificación

- **Método:** `GET`
- **Endpoint:** `/`
- **Descripción:** Confirma que la API está activa.

**Respuesta 200**
```json
{
  "status": "success",
  "message": "API de autenticacion activa. Consulta /api/auth/register y /api/auth/login"
}
```