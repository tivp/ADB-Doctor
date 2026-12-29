<div align="center">

# 🛡️ ADB Doctor

**Monitor forense y gestor de procesos y paquetes Android & Xiaomi vía WebUSB ADB en un solo archivo HTML, inspirado en System Informer.**

[![Abrir Web App](https://img.shields.io/badge/Live%20Web%20App-tivp.github.io%2Fadb--doctor-0078d4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tivp.github.io/adb-doctor)
![Single-File HTML5](https://img.shields.io/badge/Format-Single--File%20HTML5-e34f26?style=for-the-badge&logo=html5&logoColor=white)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-0f766e?style=for-the-badge)
![WebUSB ADB](https://img.shields.io/badge/Protocol-WebUSB%20ADB-0078d4?style=for-the-badge&logo=usb&logoColor=white)
![100% Español](https://img.shields.io/badge/Idioma-100%25%20Espa%C3%B1ol-c42b1c?style=for-the-badge)
![Android / HyperOS / MIUI](https://img.shields.io/badge/Target-Android%20%7C%20HyperOS%20%7C%20MIUI-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)

[![GitHub stars](https://img.shields.io/github/stars/tivp/ADB-Doctor?style=flat-square&color=f59e0b)](https://github.com/tivp/ADB-Doctor/stargazers)
[![GitHub last commit](https://img.shields.io/github/last-commit/tivp/ADB-Doctor?style=flat-square&color=0f766e)](https://github.com/tivp/ADB-Doctor/commits/main)
[![GitHub repo size](https://img.shields.io/github/repo-size/tivp/ADB-Doctor?style=flat-square&color=3b82f6)](https://github.com/tivp/ADB-Doctor)
[![GitHub issues](https://img.shields.io/github/issues/tivp/ADB-Doctor?style=flat-square&color=ef4444)](https://github.com/tivp/ADB-Doctor/issues)

[Características](#-características-principales) · [Motor Forense](#-motor-forense-y-detección-de-amenazas) · [Inicio Rápido](#-requisitos-e-inicio-rápido) · [Código de Colores](#-código-de-colores) · [Atajos](#-atajos-de-teclado) · [Disclaimer](#-disclaimer--aviso-legal)

</div>

---

> [!IMPORTANT]
> **100% local, sin backend y sin telemetría.** Todo vive dentro de un único archivo ([`xiaomi-adb-lite.html`](./xiaomi-adb-lite.html)). Ningún dato de tu dispositivo sale de tu navegador (excepto las consultas opcionales para actualizar listas públicas de firmas o abrir hashes SHA-256 en VirusTotal), y **todas las casillas de selección inician desmarcadas por defecto** para evitar acciones accidentales.

## ✨ Características principales

### 🖥️ Interfaz estilo System Informer (Dark Mode)
- **Vistas dedicadas en pestañas**: `Procesos`, `Apps de usuario`, `Apps del sistema`, `Servicios`, `Amenazas` y `Registro / Historial`.
- **Columnas redimensionables y personalizables**: ajusta el ancho de cualquier columna (también en el historial) y elige qué campos mostrar desde `Elegir columnas...` (persistencia local).
- **Columna `Sirve para`**: descripción concisa en español (`< 100` caracteres) para identificar rápidamente la función de cada aplicación o componente del sistema.
- **Filtros contextuales precisos**: toggles **`Mostrar sistema`** (`Procesos`, `Servicios`) y **`Mostrar desactivadas`** (`Apps de usuario`, `Apps del sistema`, `Servicios`, `Amenazas`).
- **Detalles de escritorio nativo**: menús contextuales redondeados estilo Windows 11, opción **`Borde superior pintado en pestañas`** en el menú `Ver` (desactivada por defecto), intervalos de actualización configurables (`0,5 s` a `10 s`), barra de notificación inline con cierre SVG circular y overlay de carga para evitar envíos duplicados.
- **Adaptado a escritorio y móvil**: layout compacto `100dvh` usable tanto en PC como en pantallas Android sin desbordamientos.

### 🛡️ Motor Forense y Detección de Amenazas
- **Puntuación instantánea sin API (`Heurística` + `VirusTotal` `0/8`–`8/8` + `Hybrid-Analysis` `0/100`–`100/100`)**:
  - **`Heurística` y `VirusTotal`**: 8 motores locales sin conexión (stalkerware, spyware, adware, origen Play Store, ejecución oculta y permisos), detalle en `Propiedades` y enlace directo al reporte web por hash **SHA-256** del APK.
  - **`Hybrid-Analysis`**: estimación conductual local `0/100`–`100/100` con acceso directo al reporte web por hash **SHA-256** (`/sample/<sha256>`), copiando además el hash al portapapeles.
  - **Indicador de actualización en vivo**: al pulsar el escudo de sincronización de amenazas en la barra superior, cambia a un círculo girando mientras descarga las listas online.
- **Heurística por origen y ejecución**: cualquier app de usuario instalada **fuera de Google Play Store** se marca automáticamente como **sospechosa**; si además está **en ejecución** (primer o segundo plano), escala inmediatamente a **crítico**. Los preloads legítimos de ROM (ej. `Screenrecorder`, `Weather2`) y permisos normales de apps verificadas en Play Store no generan falsos positivos.
- **3 listas comunitarias online sincronizables en vivo**:
  - **AssoEchap Stalkerware** (spyware y watchware conocidos).
  - **Amnesty International MVT** (indicadores públicos de vigilancia/malware).
  - **UAD-NG (Universal Android Debloater)** (clasificación de bloatware y **protección de paquetes críticos**).
- **Pestaña `Amenazas` con leyenda clara**: diferencia visualmente entre firmas **solo en base de datos** (gris), **instaladas** (ámbar), **en ejecución ahora** (rojo) y **amenazas instaladas pero desactivadas/suspendidas** (ámbar apagado).

### 🔧 Gestión segura y reversible de aplicaciones
- **`Iniciar la aplicación`**: lanza apps directamente en el dispositivo desde el menú contextual o desde `Propiedades` (detección multi-fuente compatible con Xiaomi / Android 14).
- **Desactivación en cascada reversible**: para apps protegidas de Xiaomi/HyperOS/MIUI que bloquean `disable-user`, aplica automáticamente una estrategia segura (`pm disable-user` → `pm uninstall -k --user 0` → `pm suspend` + AppOps) e incluye **`Reactivar app (Habilitar)`** para revertir.
- **Respaldo y restauración de APK en `.zip` 100% en JavaScript**: genera un backup descargable `.zip` antes de desinstalar y permite restaurar la aplicación directamente enviando el mismo archivo `.zip`.
- **Iconos reales**: extrae iconos de 16×16 directamente desde los APKs instalados.

### ⚙️ Opciones rápidas, DNS y `Configurar como de fábrica`
- **DNS Privado con latencia en vivo**: selector desplegable con medición real de tiempo de respuesta (`ms`), favicons de proveedores, nombre del servidor DNS y modo **`Automático del sistema`** limpio.
- **`Opciones y ajustes rápidos` sincronizadas con el teléfono**: al abrir el panel con un móvil conectado, lee los valores reales del dispositivo (DNS, animaciones, pantalla y ajustes ocultos) y **marca automáticamente los ajustes que ya fueron intervenidos** (desmarcarlos los revierte a fábrica), manteniendo `0 cambio(s) marcado(s)` hasta que edites alguno. Sin móvil conectado, todas las casillas inician desmarcadas.
- **`Botón Inicio (pulsación corta)`**: tres protocolos verificados con lectura posterior del estado real — **`Asistente`** (activa `assist_long_press_home_enabled=1` y restaura el rol `android.app.role.ASSISTANT` si faltaba), **`Inicio (Fábrica)`** (escribe explícitamente `assist_long_press_home_enabled=0` en lugar de `delete` para no caer en el default `1` de Android 13–15, preservando el rol de asistente), y **`Nada` forzado en 2 fases** (pone `assist_long_press_home_enabled=1` + apaga Circle to Search / MIUI y vacía el rol de asistente digital a «Ninguno»). Si la ROM bloquea `settings put` o `cmd role`, abre automáticamente la pantalla exacta (**`Navegación con botones`** o **`App de asistente digital`**). Incluye botones de 1 clic **`Abrir Nav. botones`**, **`App asistente`** y **`Detectar claves`**.
- **`Configurar como de fábrica`**: revierte los ajustes del sistema intervenidos al comportamiento vanilla de Android (utilizando `settings delete` real y valores de fábrica), junto a los botones **`Limpiar`** y **`Guardar cambios`**.

### 📲 Notificación visual y vibración en el teléfono
- Al ejecutar cambios desde el PC, envía al dispositivo una tarjeta web compacta (`100dvh`) con **ícono check SVG**, lista en viñetas Markdown legibles y **vibración**, sin exponer comandos crudos de terminal al usuario final.

---

## 🚀 Requisitos e Inicio Rápido

### Requisitos previos
- **Navegador basado en Chromium** con soporte **WebUSB**: Google Chrome, Microsoft Edge, Brave u Opera.
- **En tu dispositivo Android**:
  1. Activa las **Opciones de desarrollador** (*Ajustes → Acerca del teléfono → pulsa 7 veces en Número de compilación / Versión de OS*).
  2. Activa **Depuración USB**.
  3. **Solo en Xiaomi / Redmi / POCO (MIUI / HyperOS)**: activa también **Depuración USB (Ajustes de seguridad)** para permitir cambios de paquetes y ajustes por ADB.
- **En tu PC**: cierra cualquier servidor `adb` previo para liberar el puerto USB:
  ```bash
  adb kill-server
  ```

### Abrir online (sin instalar nada)
WebUSB funciona directamente sobre `https://` desde Chrome, Edge o Brave:

```text
https://tivp.github.io/adb-doctor
```

### Ejecutar en local
WebUSB requiere un contexto seguro (`http://localhost` o `https://`):

```bash
git clone https://github.com/tivp/ADB-Doctor.git
cd ADB-Doctor
python -m http.server 8000
```

Luego abre en Chrome/Edge/Brave:

```text
http://localhost:8000/xiaomi-adb-lite.html
```

**Alternativa con Node.js:**
```bash
npx serve .
```

**Opcional — GitHub Pages:** puedes habilitar GitHub Pages en la configuración del repositorio para abrir `xiaomi-adb-lite.html` directamente sobre `https://` desde cualquier equipo con Chromium.

---

## 🎨 Código de colores

| Color | Significado |
| :--- | :--- |
| 🔴 **Crítico** | Coincidencia con lista online peligrosa o app ejecutándose fuera de Google Play Store |
| 🟠 **Sospechoso** | Instalada fuera de Google Play Store / APK externa |
| 🟢 **Primer plano activo** | App visible en pantalla o con servicio en primer plano (FGS) |
| 🟡 **Segundo plano** | App de usuario en ejecución / servicio activo en segundo plano |
| 🔵 **Proceso del sistema** | Proceso o servicio del sistema Android en ejecución |
| ⚪ **Detenida** | Sin proceso activo en memoria |
| 🟫 **Amenaza desactivada** | Firma peligrosa presente en el dispositivo, pero desactivada o suspendida |
| ⬛ **Desactivada / Retirada** | App desactivada o desinstalada para el usuario 0 |

---

## ⌨️ Atajos de teclado

| Atajo | Acción |
| :--- | :--- |
| `Ctrl+K` | Enfocar buscador de procesos / paquetes |
| `Ctrl+I` | Abrir **Información del sistema** |
| `Ctrl+M` | Vista dev del overlay: **Android** → **iPhone** → **Original (PC)** |
| `F5` | Actualizar lista inmediatamente |
| `F6` | Activar / pausar actualización automática |
| `Enter` / Doble clic | Abrir **Propiedades** (detalle y 8 motores tipo VirusTotal) |
| `Supr` | Detener proceso seleccionado (`am force-stop`) |
| `Clic derecho` | Abrir menú contextual completo |
| `Ctrl` / `Mayús` + Clic | Selección múltiple |

---

## 📁 Estructura del proyecto

ADB Doctor mantiene una filosofía **single-file** y cero dependencias externas:

```text
ADB-Doctor/
├── xiaomi-adb-lite.html   # Aplicación completa (UI, driver WebUSB ADB, motor forense, ZIP y DNS)
├── README.md              # Documentación del proyecto
├── LICENSE                # Licencia MIT
└── .gitignore             # Excluye archivos temporales y respaldos locales (.apk / .zip)
```

---

## ⚠️ Disclaimer / Aviso Legal

> [!CAUTION]
> **Úsalo bajo tu propia responsabilidad.** Este software se proporciona **"tal cual" (*AS IS*)**, sin garantías de ningún tipo, expresas ni implícitas, conforme a la [Licencia MIT](./LICENSE). El autor y los colaboradores no se hacen responsables por pérdida de datos, mal funcionamiento de aplicaciones, inestabilidad del sistema o daños derivados del uso de esta herramienta.

> [!WARNING]
> - **Riesgos inherentes a ADB:** Aunque ADB Doctor prioriza acciones reversibles (desactivación segura, `Reactivar app`, respaldo `.zip`, lista de paquetes protegidos de UAD-NG y `Configurar como de fábrica`), deshabilitar o desinstalar componentes críticos del sistema operativo puede provocar cierres forzados, pérdida de funcionalidades o **bootloop**. Haz siempre una copia de seguridad de tus datos importantes y utiliza la opción **`Respaldar APK (.zip)`** antes de desinstalar.
> - **Precisión del escáner:** La puntuación heurística (`0/8`–`8/8`) y las listas comunitarias (**AssoEchap Stalkerware**, **Amnesty International MVT**, **UAD-NG**) tienen carácter exclusivamente orientativo e informativo. Pueden existir falsos positivos o falsos negativos y **no sustituyen un análisis forense profesional ni un antivirus certificado**.
> - **Sin afiliación oficial:** ADB Doctor es un proyecto independiente y no está afiliado, patrocinado ni respaldado por **Xiaomi**, **Google / Android**, **VirusTotal**, **System Informer**, **AssoEchap**, **Amnesty International** ni **UAD-NG**.
> - **Uso autorizado:** Esta herramienta está destinada únicamente a la administración, diagnóstico y auditoría de seguridad en dispositivos **propios** o con **autorización expresa** de su propietario.

---

## Detección automática de enlaces 404 (VirusTotal y Hybrid-Analysis)

Como VirusTotal y Hybrid-Analysis bloquean CORS en el navegador, ADB Doctor incluye un **Cloudflare Worker gratuito** opcional ([`cloudflare-worker.js`](./cloudflare-worker.js)) para comprobar si cada SHA-256 existe antes de abrirlo. Si devuelve **404 / Item not found**, la celda pasa a mostrarse como **texto plano apagado (sin subrayado ni clic)** y queda guardada en caché local.

1. Crea un Worker gratis en [Cloudflare Workers](https://dash.cloudflare.com/) y pega el contenido de `cloudflare-worker.js` (o pulsa **`Copiar código del Worker`** en ADB Doctor → `Herramientas` → `Verificador de enlaces 404 (Worker)…`).
2. *(Opcional para VirusTotal)* En **Settings → Variables and Secrets** del Worker, añade un secreto llamado **`VT_API_KEY`** con tu clave gratuita de VirusTotal (**Hybrid-Analysis ya funciona sin API key**).
3. Copia la URL `https://tu-worker.tu-usuario.workers.dev` en ADB Doctor → `Herramientas` → `Verificador de enlaces 404 (Worker)…`, pulsa **`Probar`** y **`Guardar`**.

También puedes marcar o restaurar cualquier enlace manualmente desde **clic derecho → `Estado de enlaces VT/HA`**.

---

<div align="center">
Hecho con enfoque en claridad, seguridad reversible y control total sobre tu dispositivo Android.
</div>
