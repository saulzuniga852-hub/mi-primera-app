# Control de asistencia web con Firebase

Esta versión agrega una aplicación web (HTML, CSS y JavaScript) para control de asistencia empresarial con:

- Login con email y contraseña (Firebase Auth).
- Marcación de **entrada/salida**.
- Guardado automático de fecha/hora en Firestore.
- Geolocalización del navegador.
- Restricción por radio de 50 metros desde un punto fijo.
- Historial por usuario.
- Vista de administrador para ver todos los registros.
- Validación para evitar **entrada dos veces seguidas** o **salida dos veces seguidas**.

## Estructura solicitada

- `login.html`
- `index.html`
- `app.js`

## 1) Crear proyecto Firebase

1. Entra a [Firebase Console](https://console.firebase.google.com).
2. Crea un proyecto nuevo (o usa uno existente).
3. En **Authentication > Sign-in method**, habilita **Email/Password**.
4. En **Firestore Database**, crea la base de datos en modo producción o prueba.
5. En **Project settings > General > Your apps**, agrega una app web y copia la configuración.

## 2) Configurar `app.js`

En `app.js`, busca este bloque y reemplaza cada valor:

```js
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
};
```

También puedes definir los correos administradores:

```js
const ADMIN_EMAILS = ["admin@empresa.com"];
```

## 3) Crear usuarios

En Firebase Authentication:

1. Ve a **Users**.
2. Crea usuarios con email y contraseña.
3. Al menos uno debería ser el correo admin definido en `ADMIN_EMAILS`.

## 4) Reglas de Firestore (ejemplo inicial)

Usa reglas básicas para pruebas (ajústalas para producción):

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /asistencias/{docId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 5) Ejecutar localmente paso a paso

Como son archivos estáticos con módulos ES, usa un servidor local:

1. Instala dependencias del repo (opcional para esta parte web, pero recomendado):

```bash
npm install
```

2. Levanta servidor local simple con Node:

```bash
npx serve .
```

3. Abre en navegador la URL que te muestre (por ejemplo `http://localhost:3000`).
4. Ve a `http://localhost:3000/login.html`.

## 6) Flujo de uso

1. Inicia sesión en `login.html`.
2. En `index.html`, pulsa **Marcar entrada** o **Marcar salida**.
3. El sistema pedirá permiso de ubicación.
4. Si estás a más de 50 metros de `(14.0723, -87.1921)`, mostrará mensaje de fuera de rango.
5. Si intentas repetir el mismo tipo de marca consecutiva, se bloqueará.
6. Verás tu historial personal.
7. Si eres admin, verás la tabla global de todos los usuarios.

## Notas importantes

- Si pruebas desde escritorio, la ubicación puede ser imprecisa según navegador/red.
- `createdAt` usa `serverTimestamp()` de Firestore para registrar fecha/hora.
- En producción, ajusta reglas de Firestore para control por roles reales (claims/custom roles).
