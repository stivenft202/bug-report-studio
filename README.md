# Bug Report Studio

App portable para Windows que crea reportes visuales de bugs de videojuegos, pensados para entregárselos a un agente de Muse.

## Qué hace

- Pega capturas con **Ctrl+V**, arrástralas o elígelas desde archivos.
- Cada imagen abre un mini formulario con título, descripción, prioridad y estado.
- Edita la imagen con pincel, flechas, círculos, texto editable y movible, borrador y recorte.
- Cambia color y grosor del pincel y tamaño del texto.
- Reordena bugs con flechas arriba/abajo.
- Vista en filas o grilla con vistas previas grandes.
- Selección individual o múltiple para eliminar varios bugs.
- Título y texto general del reporte, más descripción específica por bug.
- Guardado manual con confirmación final; registra fecha y hora con minutos y segundos.
- Exporta una carpeta con `reporte.md`, `reporte.json` e imágenes numeradas, incluyendo la original cuando difiere de la marcada.
- Sube esa carpeta a Google Drive, a una carpeta existente o a una nueva.
- Busca actualizaciones en GitHub Releases y, en la app portable de Windows, descarga el ZIP, se cierra, instala y vuelve a abrirse.
- Tema oscuro/claro e interfaz en español/inglés.

## Uso rápido

1. Escribe el título y el texto general.
2. Copia una captura del juego y pégala con **Ctrl+V**.
3. Marca el problema, describe el bug y elige prioridad/estado.
4. Repite con las demás capturas y ordénalas.
5. Pulsa **Guardar** para guardar el proyecto editable `.bugreport.json`.
6. Pulsa **Exportar carpeta** o **Google Drive** para generar el paquete que leerá Muse.

## Google Drive: configuración única

Google no permite que una app de escritorio inicie sesión sin registrarla. Por eso, la primera vez:

1. En Google Cloud Console crea o elige un proyecto.
2. Habilita **Google Drive API**.
3. Configura la pantalla de consentimiento OAuth y agrega tu correo como usuario de prueba si la app queda en modo de prueba.
4. Crea credenciales OAuth de tipo **Aplicación de escritorio**.
5. En Bug Report Studio abre **Google Drive → Configuración de conexión de Google** y pega el Client ID y el Client Secret.
6. Pulsa **Conectar y elegir cuenta**. Google abrirá el navegador para elegir la cuenta.

El token queda guardado localmente en la carpeta de datos de la app y cifrado con el almacén seguro del sistema cuando está disponible. La app pide acceso a Drive para poder listar tus carpetas existentes y subir el reporte a la que elijas.

## Actualizaciones con GitHub

La app busca releases en el repositorio configurado en el botón de actualización. El valor inicial es:

```text
stivenft202/bug-report-studio
```

Cada release debe incluir este archivo ZIP portable:

```text
BugReportStudio-win32-x64.zip
```

El ZIP debe contener la carpeta `BugReportStudio-win32-x64` con `BugReportStudio.exe` dentro. El workflow incluido en `.github/workflows/release.yml` compila en Windows, crea el ZIP y lo adjunta a la release cuando se publica una etiqueta como `v0.2.0`.

## Desarrollo

```bash
npm install
npm start
npm test
npm run package:win
```

La primera versión es funcional básica: está pensada para usarla, probarla y mejorarla con actualizaciones desde GitHub.
