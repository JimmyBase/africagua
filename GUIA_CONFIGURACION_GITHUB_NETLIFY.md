# Guía Completa: Configurar GitHub Actions para Deploy Automático en Netlify con HTTPS

Esta guía te llevará paso a paso para configurar tu sitio web para que se despliegue automáticamente en **www.africaguacanarias.com** con certificado SSL (candado verde de seguridad) cada vez que hagas cambios en GitHub.

---

## Índice

1. [Obtener Credenciales de Netlify](#1-obtener-credenciales-de-netlify)
2. [Configurar Secretos en GitHub](#2-configurar-secretos-en-github)
3. [Desactivar GitHub Pages](#3-desactivar-github-pages)
4. [Configurar Dominio en Netlify](#4-configurar-dominio-en-netlify)
5. [Configurar DNS del Dominio](#5-configurar-dns-del-dominio)
6. [Activar HTTPS/SSL](#6-activar-httpsssl)
7. [Probar el Deploy Automático](#7-probar-el-deploy-automático)
8. [Verificar Seguridad HTTPS](#8-verificar-seguridad-https)

---

## 1. Obtener Credenciales de Netlify

### 1.1. Obtener Access Token

1. Ir a: https://app.netlify.com/user/applications
2. Hacer clic en **"New access token"**
3. Darle un nombre descriptivo: `GitHub Actions Deploy`
4. Hacer clic en **"Generate token"**
5. **IMPORTANTE:** Copiar el token inmediatamente (solo se muestra una vez)
6. Guardar el token en un lugar seguro temporalmente

### 1.2. Verificar Site ID

Tu Site ID ya lo tienes identificado:
```
418e1a7a-e735-4fff-8816-4ed02ec3c38c
```

Para verificarlo:
1. Ir a: https://app.netlify.com/sites/africaguacanarias/configuration/general
2. En "Site information" buscar "Site ID"
3. Confirmar que coincide con el ID de arriba

---

## 2. Configurar Secretos en GitHub

Ahora vas a guardar toda la información sensible de forma segura en GitHub.

### 2.1. Acceder a la Configuración de Secretos

1. Ir a tu repositorio en GitHub
2. Hacer clic en **"Settings"** (configuración)
3. En el menú lateral izquierdo: **"Secrets and variables"** > **"Actions"**
4. Hacer clic en **"New repository secret"**

### 2.2. Agregar Secretos de Netlify (REQUERIDOS)

**Secreto 1: NETLIFY_AUTH_TOKEN**
- Name: `NETLIFY_AUTH_TOKEN`
- Secret: (pegar el token que copiaste en el paso 1.1)
- Hacer clic en **"Add secret"**

**Secreto 2: NETLIFY_SITE_ID**
- Name: `NETLIFY_SITE_ID`
- Secret: `418e1a7a-e735-4fff-8816-4ed02ec3c38c`
- Hacer clic en **"Add secret"**

### 2.3. Agregar Secretos de Firebase (REQUERIDOS)

Obtén estos valores de tu consola de Firebase: https://console.firebase.google.com/

**VITE_FIREBASE_API_KEY**
- Name: `VITE_FIREBASE_API_KEY`
- Secret: (tu clave API de Firebase)

**VITE_FIREBASE_AUTH_DOMAIN**
- Name: `VITE_FIREBASE_AUTH_DOMAIN`
- Secret: (tu dominio de autenticación, formato: `proyecto.firebaseapp.com`)

**VITE_FIREBASE_PROJECT_ID**
- Name: `VITE_FIREBASE_PROJECT_ID`
- Secret: (tu ID de proyecto)

**VITE_FIREBASE_STORAGE_BUCKET**
- Name: `VITE_FIREBASE_STORAGE_BUCKET`
- Secret: (tu bucket de almacenamiento)

**VITE_FIREBASE_MESSAGING_SENDER_ID**
- Name: `VITE_FIREBASE_MESSAGING_SENDER_ID`
- Secret: (tu sender ID)

**VITE_FIREBASE_APP_ID**
- Name: `VITE_FIREBASE_APP_ID`
- Secret: (tu app ID)

**VITE_FIREBASE_MEASUREMENT_ID** (opcional)
- Name: `VITE_FIREBASE_MEASUREMENT_ID`
- Secret: (tu measurement ID si usas Analytics)

**VITE_FIREBASE_DATABASE_URL** (opcional)
- Name: `VITE_FIREBASE_DATABASE_URL`
- Secret: (URL de tu Realtime Database si la usas)

### 2.4. Agregar Secreto de Google Maps (REQUERIDO)

Obtén tu API key de: https://console.cloud.google.com/google/maps-apis

**VITE_GOOGLE_MAPS_API_KEY**
- Name: `VITE_GOOGLE_MAPS_API_KEY`
- Secret: (tu Google Maps API Key)

### 2.5. Agregar Secretos Opcionales

**VITE_ADMIN_PASSWORD** (si usas panel de administración)
- Name: `VITE_ADMIN_PASSWORD`
- Secret: (tu contraseña de administrador)

**VITE_SUPABASE_URL** (si usas Supabase)
- Name: `VITE_SUPABASE_URL`
- Secret: (URL de tu proyecto Supabase)

**VITE_SUPABASE_ANON_KEY** (si usas Supabase)
- Name: `VITE_SUPABASE_ANON_KEY`
- Secret: (tu clave anónima de Supabase)

### 2.6. Verificar Todos los Secretos

Al finalizar, deberías tener al menos estos secretos configurados:
- ✅ NETLIFY_AUTH_TOKEN
- ✅ NETLIFY_SITE_ID
- ✅ VITE_FIREBASE_API_KEY
- ✅ VITE_FIREBASE_AUTH_DOMAIN
- ✅ VITE_FIREBASE_PROJECT_ID
- ✅ VITE_FIREBASE_STORAGE_BUCKET
- ✅ VITE_FIREBASE_MESSAGING_SENDER_ID
- ✅ VITE_FIREBASE_APP_ID
- ✅ VITE_GOOGLE_MAPS_API_KEY

---

## 3. Desactivar GitHub Pages

Para evitar conflictos y deploys duplicados:

1. Ir a **"Settings"** de tu repositorio en GitHub
2. En el menú lateral, buscar **"Pages"**
3. En la sección **"Source"**, si está activo:
   - Seleccionar **"None"** en el dropdown
   - Hacer clic en **"Save"**
4. GitHub Pages quedará desactivado

---

## 4. Configurar Dominio en Netlify

### 4.1. Verificar o Agregar Dominio Personalizado

1. Ir a: https://app.netlify.com/sites/africaguacanarias/configuration/domain
2. Verificar que aparezca **www.africaguacanarias.com**
3. Si NO aparece, hacer lo siguiente:
   - Hacer clic en **"Add custom domain"**
   - Escribir: `www.africaguacanarias.com`
   - Hacer clic en **"Verify"**
   - Si eres el propietario, hacer clic en **"Yes, add domain"**

### 4.2. Configurar Dominio Principal

1. En la lista de dominios, buscar **www.africaguacanarias.com**
2. Si no tiene la etiqueta "Primary domain":
   - Hacer clic en **"Options"** (tres puntos) junto al dominio
   - Seleccionar **"Set as primary domain"**
3. Esto asegura que todo el tráfico se redirija a www.africaguacanarias.com

### 4.3. Obtener Información de DNS

Netlify te mostrará la configuración DNS necesaria. Toma nota de:
- **Registro CNAME** recomendado
- O la **dirección IP** si usas registros A

---

## 5. Configurar DNS del Dominio

### 5.1. Acceder a tu Proveedor de DNS

Ir al panel de control donde compraste o gestionas el dominio **africaguacanarias.com** (puede ser GoDaddy, Namecheap, Google Domains, Cloudflare, etc.).

### 5.2. Agregar Registro CNAME para www

**Configuración recomendada:**

| Tipo  | Nombre/Host | Valor/Destino                      | TTL  |
|-------|-------------|------------------------------------|------|
| CNAME | www         | africaguacanarias.netlify.app      | 3600 |

**Pasos generales:**
1. Buscar la sección **"DNS"** o **"DNS Management"**
2. Hacer clic en **"Add Record"** o **"Agregar registro"**
3. Seleccionar tipo: **CNAME**
4. Nombre/Host: **www**
5. Valor/Destino: **africaguacanarias.netlify.app**
6. TTL: **3600** (o automático)
7. Guardar cambios

### 5.3. Configurar Dominio Raíz (Opcional pero Recomendado)

Para que **africaguacanarias.com** (sin www) también funcione:

**Opción A: Si tu proveedor soporta ALIAS o ANAME:**
| Tipo  | Nombre/Host | Valor/Destino                      | TTL  |
|-------|-------------|------------------------------------|------|
| ALIAS | @           | africaguacanarias.netlify.app      | 3600 |

**Opción B: Si solo permite registros A:**
1. Ir a Netlify: https://app.netlify.com/sites/africaguacanarias/configuration/domain
2. Buscar la IP de Netlify (generalmente aparece en "DNS configuration")
3. Agregar registro A:
   - Tipo: **A**
   - Nombre/Host: **@**
   - Valor: **[IP de Netlify]**
   - TTL: **3600**

### 5.4. Eliminar Configuraciones Antiguas

**IMPORTANTE:** Si tienes registros DNS antiguos que apuntan a otros lugares:
- Eliminar registros A viejos que apunten a @ o www
- Eliminar registros CNAME viejos que apunten a @ o www
- Mantener solo los nuevos registros que apuntan a Netlify

### 5.5. Esperar Propagación DNS

La propagación de DNS puede tomar:
- **Mínimo:** 5-30 minutos
- **Máximo:** 24-48 horas (en casos extremos)

Puedes verificar la propagación en: https://www.whatsmydns.net/

---

## 6. Activar HTTPS/SSL

Una vez que el DNS esté propagado y verificado:

### 6.1. Verificar DNS en Netlify

1. Ir a: https://app.netlify.com/sites/africaguacanarias/configuration/domain
2. Scroll hasta la sección **"HTTPS"**
3. Hacer clic en **"Verify DNS configuration"**
4. Esperar a que aparezca "DNS configured correctly"

### 6.2. Provisionar Certificado SSL

1. En la misma sección "HTTPS", hacer clic en **"Provision certificate"**
2. Netlify solicitará automáticamente un certificado Let's Encrypt
3. Esperar 1-2 minutos hasta que aparezca "Certificate active"

### 6.3. Forzar HTTPS

1. Una vez que el certificado esté activo
2. Activar el switch **"Force HTTPS"**
3. Esto redirigirá automáticamente todo el tráfico HTTP a HTTPS

### 6.4. Configurar HSTS (Opcional pero Recomendado)

Para mayor seguridad:
1. En la sección HTTPS, buscar **"HTTP Strict Transport Security (HSTS)"**
2. Activar el switch **"Enable HSTS"**
3. Esto indica a los navegadores que siempre usen HTTPS

---

## 7. Probar el Deploy Automático

Ahora vamos a probar que todo funcione correctamente.

### 7.1. Hacer un Cambio en el Código

1. Hacer un pequeño cambio en cualquier archivo (ejemplo: cambiar un texto)
2. Hacer commit del cambio
3. Hacer push a GitHub:
   ```bash
   git add .
   git commit -m "Test: Verificar deploy automático"
   git push origin main
   ```

### 7.2. Verificar el Workflow en GitHub

1. Ir a tu repositorio en GitHub
2. Hacer clic en la pestaña **"Actions"**
3. Deberías ver un nuevo workflow corriendo: **"Deploy to Netlify"**
4. Hacer clic en él para ver el progreso en tiempo real
5. Esperar a que todas las tareas se completen con checkmark verde ✅

**Tiempo estimado:** 2-5 minutos

### 7.3. Verificar en Netlify

1. Ir a: https://app.netlify.com/sites/africaguacanarias/deploys
2. Deberías ver un nuevo deploy con estado **"Published"**
3. Hacer clic en el deploy para ver los detalles

### 7.4. Verificar el Sitio en Producción

1. Abrir navegador
2. Ir a: **https://www.africaguacanarias.com**
3. Verificar que los cambios aparezcan
4. **Importante:** Si no ves cambios, hacer Ctrl+F5 para refrescar la caché

---

## 8. Verificar Seguridad HTTPS

### 8.1. Verificar Candado Verde

1. Abrir **https://www.africaguacanarias.com** en varios navegadores:
   - Google Chrome
   - Mozilla Firefox
   - Microsoft Edge
   - Safari (si tienes Mac)

2. En la barra de direcciones deberías ver:
   - 🔒 **Candado cerrado** (verde o gris según el navegador)
   - **"https://"** al inicio de la URL
   - Al hacer clic en el candado debería decir **"Conexión segura"**

### 8.2. Verificar Certificado SSL

En el navegador:
1. Hacer clic en el **candado** en la barra de direcciones
2. Hacer clic en **"Certificado"** o **"Certificate"**
3. Verificar:
   - Emitido por: **Let's Encrypt**
   - Válido para: **www.africaguacanarias.com**
   - Fecha de expiración: (debería ser válido por ~90 días, se renueva automáticamente)

### 8.3. Probar con SSL Labs (Opcional)

Para un análisis completo de seguridad:
1. Ir a: https://www.ssllabs.com/ssltest/
2. Escribir: `www.africaguacanarias.com`
3. Hacer clic en **"Submit"**
4. Esperar 2-3 minutos para el análisis completo
5. Objetivo: Obtener calificación **A** o **A+**

---

## Flujo de Trabajo Continuo

De ahora en adelante, el proceso es completamente automático:

### Hacer Cambios y Publicar

1. **Editar archivos** en tu editor de código favorito
2. **Hacer commit:**
   ```bash
   git add .
   git commit -m "Descripción del cambio"
   ```
3. **Hacer push:**
   ```bash
   git push origin main
   ```
4. **Esperar 2-5 minutos** y los cambios estarán en producción
5. **Verificar** en https://www.africaguacanarias.com

### Monitoreo

- **Ver estado de deploys:** https://app.netlify.com/sites/africaguacanarias/deploys
- **Ver workflows de GitHub:** https://github.com/[tu-usuario]/[tu-repo]/actions
- **Recibir notificaciones:** Netlify puede enviar notificaciones por email

---

## Solución de Problemas

### El workflow falla en GitHub Actions

**Verificar:**
1. Que todos los secretos estén configurados correctamente
2. Ver los logs del workflow en la pestaña "Actions"
3. Verificar que NETLIFY_AUTH_TOKEN y NETLIFY_SITE_ID sean correctos

### El sitio no muestra cambios

**Soluciones:**
1. Esperar 2-5 minutos más (puede tomar tiempo)
2. Hacer Ctrl+F5 para limpiar caché del navegador
3. Abrir en modo incógnito para verificar
4. Verificar en Netlify que el deploy se completó

### El DNS no propaga

**Soluciones:**
1. Esperar más tiempo (puede tomar hasta 48 horas)
2. Verificar configuración DNS con: https://www.whatsmydns.net/
3. Verificar que no haya registros DNS conflictivos
4. Contactar al proveedor de dominio

### No aparece el candado HTTPS

**Soluciones:**
1. Verificar que DNS esté correctamente configurado
2. Verificar en Netlify que el certificado esté activo
3. Asegurarse de que "Force HTTPS" esté activado
4. Esperar unos minutos más para que el certificado se active

---

## Recursos Adicionales

- **Documentación de Netlify:** https://docs.netlify.com/
- **GitHub Actions:** https://docs.github.com/en/actions
- **Let's Encrypt SSL:** https://letsencrypt.org/
- **Verificar SSL:** https://www.ssllabs.com/ssltest/

---

## Contacto y Soporte

Si tienes problemas durante la configuración:
1. Revisar los logs en GitHub Actions
2. Revisar los logs en Netlify
3. Buscar el error específico en la documentación
4. Consultar con tu equipo de desarrollo

---

**Última actualización:** Enero 2026
**Versión:** 1.0
