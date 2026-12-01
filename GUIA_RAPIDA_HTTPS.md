# Guía Rápida: Configurar HTTPS en 10 Pasos

Esta es una versión resumida de la configuración. Para detalles completos, consulta `GUIA_CONFIGURACION_GITHUB_NETLIFY.md`.

---

## Checklist Rápido

### Paso 1: Obtener Token de Netlify (2 minutos)
- [ ] Ir a https://app.netlify.com/user/applications
- [ ] Crear nuevo token: "GitHub Actions Deploy"
- [ ] Copiar y guardar el token

### Paso 2: Configurar Secretos en GitHub (5 minutos)
Ir a tu repositorio > Settings > Secrets and variables > Actions

**Secretos Mínimos Requeridos:**
- [ ] `NETLIFY_AUTH_TOKEN` → (token del paso 1)
- [ ] `NETLIFY_SITE_ID` → `418e1a7a-e735-4fff-8816-4ed02ec3c38c`
- [ ] `VITE_FIREBASE_API_KEY` → (de Firebase Console)
- [ ] `VITE_FIREBASE_AUTH_DOMAIN` → (de Firebase Console)
- [ ] `VITE_FIREBASE_PROJECT_ID` → (de Firebase Console)
- [ ] `VITE_FIREBASE_STORAGE_BUCKET` → (de Firebase Console)
- [ ] `VITE_FIREBASE_MESSAGING_SENDER_ID` → (de Firebase Console)
- [ ] `VITE_FIREBASE_APP_ID` → (de Firebase Console)
- [ ] `VITE_GOOGLE_MAPS_API_KEY` → (de Google Cloud Console)

### Paso 3: Desactivar GitHub Pages (1 minuto)
- [ ] Ir a Settings > Pages
- [ ] Seleccionar "None" en Source
- [ ] Guardar

### Paso 4: Configurar DNS (5 minutos)
En tu proveedor de dominio:

**Registro CNAME:**
```
Tipo:   CNAME
Host:   www
Valor:  africaguacanarias.netlify.app
TTL:    3600
```

**Registro A o ALIAS (opcional):**
```
Tipo:   A o ALIAS
Host:   @
Valor:  africaguacanarias.netlify.app (o IP de Netlify)
TTL:    3600
```

- [ ] Eliminar registros DNS antiguos que apunten a www o @

### Paso 5: Esperar Propagación DNS (5-30 minutos)
- [ ] Verificar en https://www.whatsmydns.net/
- [ ] Esperar hasta ver el nuevo valor propagado

### Paso 6: Activar SSL en Netlify (2 minutos)
- [ ] Ir a https://app.netlify.com/sites/africaguacanarias/configuration/domain
- [ ] Sección "HTTPS" > Verify DNS configuration
- [ ] Provision certificate
- [ ] Activar "Force HTTPS"

### Paso 7: Hacer Push a GitHub (1 minuto)
```bash
git add .
git commit -m "Configurar deploy automático a Netlify"
git push origin main
```

### Paso 8: Verificar Workflow (3 minutos)
- [ ] Ir a GitHub > pestaña "Actions"
- [ ] Verificar que "Deploy to Netlify" se ejecute correctamente
- [ ] Esperar checkmark verde ✅

### Paso 9: Verificar Sitio (1 minuto)
- [ ] Abrir https://www.africaguacanarias.com
- [ ] Verificar que carga correctamente
- [ ] Ctrl+F5 si es necesario

### Paso 10: Verificar HTTPS (1 minuto)
- [ ] Ver candado verde 🔒 en la barra de direcciones
- [ ] Hacer clic en el candado
- [ ] Verificar "Conexión segura"

---

## Tiempo Total Estimado

- **Configuración activa:** ~20 minutos
- **Espera de DNS:** 5-30 minutos (variable)
- **Total:** 25-50 minutos

---

## Comandos Útiles

### Verificar estado de Git
```bash
git status
git log --oneline -5
```

### Hacer deploy manual
```bash
git add .
git commit -m "Tu mensaje aquí"
git push origin main
```

### Ver logs de build localmente
```bash
npm run build
```

---

## URLs Importantes

| Recurso | URL |
|---------|-----|
| Netlify Site | https://app.netlify.com/sites/africaguacanarias |
| Netlify Tokens | https://app.netlify.com/user/applications |
| GitHub Actions | https://github.com/[tu-repo]/actions |
| Verificar DNS | https://www.whatsmydns.net/ |
| Verificar SSL | https://www.ssllabs.com/ssltest/ |
| Tu Sitio | https://www.africaguacanarias.com |

---

## Solución Rápida de Problemas

| Problema | Solución Rápida |
|----------|-----------------|
| Workflow falla | Verificar secretos en GitHub |
| No hay candado | Verificar DNS y SSL en Netlify |
| Sitio no carga | Esperar propagación DNS (hasta 24h) |
| Cambios no aparecen | Ctrl+F5 o modo incógnito |
| Error de build | Ver logs en Actions |

---

## Próximos Pasos

Una vez configurado, cada push a main desplegará automáticamente:

1. Hacer cambios en tu código
2. `git add . && git commit -m "mensaje" && git push`
3. Esperar 2-5 minutos
4. Cambios visibles en www.africaguacanarias.com

---

Para más detalles, consulta: **GUIA_CONFIGURACION_GITHUB_NETLIFY.md**
