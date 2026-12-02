# WMS Col 3:23 — Soñarimport S.A.

Sistema de gestión de almacén (WMS) de Soñarimport S.A., en migración desde un artifact de Claude hacia hosting propio e independiente.

## Arquitectura objetivo

- **Frontend**: HTML/CSS/JS estático, publicado con GitHub Pages.
- **Autenticación**: Firebase Authentication (correo + contraseña), con roles (picker, supervisor, admin). Sin registro público: las cuentas las crea un administrador.
- **Base de datos**: Firebase Firestore — datos compartidos en tiempo real entre todos los usuarios y dispositivos, independiente de cualquier cuenta de Claude.

## Estado del proyecto

🚧 En migración activa.

- [x] Repositorio conectado y accesible
- [ ] Código original extraído a `legacy/`
- [ ] Proyecto de Firebase creado (Auth + Firestore)
- [ ] App adaptada para usar Firestore + login
- [ ] Datos existentes migrados
- [ ] Desplegado en GitHub Pages y probado con varios usuarios/roles

## Estructura

- `legacy/` — Copia de referencia del HTML original del artifact "Col 3:23" (no se despliega tal cual; es solo insumo para la migración).
- *(próximamente)* `index.html`, `css/`, `js/`, `firebase-config.js` — la app ya adaptada.

## Seguridad

- Reglas de seguridad de Firestore restringen el acceso según el rol del usuario autenticado.
- Sin registro público de usuarios.
- Ninguna credencial o secreto se sube a este repositorio (ver `.gitignore`).
- 2FA habilitado en la cuenta de GitHub del propietario.
- Acceso de la GitHub App limitado únicamente a este repositorio.
