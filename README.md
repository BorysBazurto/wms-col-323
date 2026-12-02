# WMS Col 3:23 — Soñarimport S.A.

Sistema de gestión de almacén (WMS) de Soñarimport S.A., en migración desde un artifact de Claude hacia hosting propio e independiente.

## Arquitectura objetivo

- **Frontend**: HTML/CSS/JS estático, publicado con GitHub Pages.
- **Autenticación**: Firebase Authentication (correo + contraseña), con roles (picker, supervisor, admin). Sin registro público: las cuentas las crea un administrador.
- **Base de datos**: Firebase Firestore — datos compartidos en tiempo real entre todos los usuarios y dispositivos, independiente de cualquier cuenta de Claude.

## Estado del proyecto

🚧 En migración activa (ya en `main`).

- [x] Repositorio conectado y accesible
- [x] Código original extraído a `legacy/`
- [x] Proyecto de Firebase creado (Auth + Firestore)
- [x] App adaptada para usar Firestore + login
- [x] Reglas de seguridad revisadas (revisión independiente + correcciones aplicadas)
- [ ] Primer usuario admin creado a mano en Firebase (bootstrap, ver `firestore.rules`)
- [ ] Datos existentes migrados (pendiente de decidir alcance)
- [ ] Desplegado en GitHub Pages y probado con varios usuarios/roles

## Estructura

- `legacy/` — Copia de referencia del HTML original del artifact "Col 3:23" (no se despliega tal cual; es solo insumo para la migración).
- `index.html` — la app, en la raíz del repo para que GitHub Pages la sirva directo desde `main`.
- `css/styles.css` — todos los estilos (antes estaban en varios `<style>` dentro del HTML).
- `js/firebase-config.js` — configuración e inicialización de Firebase (valores públicos de cliente).
- `js/auth-shim.js` — login, control de acceso por rol, y la capa de compatibilidad que conecta `legacy-app.js` con Firebase Auth/Firestore sin tocar su lógica.
- `js/legacy-app.js` — la lógica original de la app (extraída casi sin cambios del artifact).
- `img/` — `bienvenida.jpg` todavía falta por subir (ver el comentario TODO junto al splash en `index.html`).
- `firestore.rules` — reglas de seguridad de Firestore (control de acceso por rol).

## Seguridad

- Reglas de seguridad de Firestore restringen el acceso según el rol del usuario autenticado.
- Sin registro público de usuarios.
- Ninguna credencial o secreto se sube a este repositorio (ver `.gitignore`).
- 2FA habilitado en la cuenta de GitHub del propietario.
- Acceso de la GitHub App limitado únicamente a este repositorio.
