const { app, BrowserWindow, dialog, ipcMain, shell, safeStorage } = require('electron');
const path = require('path');
const fs = require('fs/promises');
const fssync = require('fs');
const http = require('http');
const crypto = require('crypto');
const { spawn } = require('child_process');
const { safeName, prepareExportFiles, writeExportFolder } = require('./exporter');

let mainWindow = null;

function settingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

async function readSettings() {
  try {
    return JSON.parse(await fs.readFile(settingsPath(), 'utf8'));
  } catch {
    return {};
  }
}

async function writeSettings(settings) {
  await fs.mkdir(path.dirname(settingsPath()), { recursive: true });
  await fs.writeFile(settingsPath(), JSON.stringify(settings, null, 2), 'utf8');
}

function encryptValue(value) {
  if (!value) return '';
  if (safeStorage.isEncryptionAvailable()) {
    return 'enc:' + safeStorage.encryptString(value).toString('base64');
  }
  return 'plain:' + Buffer.from(value, 'utf8').toString('base64');
}

function decryptValue(value) {
  if (!value) return '';
  try {
    if (value.startsWith('enc:')) {
      return safeStorage.decryptString(Buffer.from(value.slice(4), 'base64'));
    }
    if (value.startsWith('plain:')) {
      return Buffer.from(value.slice(6), 'base64').toString('utf8');
    }
  } catch {
    return '';
  }
  return value;
}

async function getDriveConfig() {
  const settings = await readSettings();
  const drive = settings.drive || {};
  return {
    clientId: drive.clientId || '',
    clientSecret: decryptValue(drive.clientSecret || ''),
    accessToken: decryptValue(drive.accessToken || ''),
    refreshToken: decryptValue(drive.refreshToken || ''),
    expiresAt: drive.expiresAt || 0,
    accountEmail: drive.accountEmail || '',
    accountName: drive.accountName || ''
  };
}

async function saveDriveConfig(partial) {
  const settings = await readSettings();
  const current = settings.drive || {};
  const next = { ...current };
  if ('clientId' in partial) next.clientId = partial.clientId || '';
  if ('clientSecret' in partial) next.clientSecret = encryptValue(partial.clientSecret || '');
  if ('accessToken' in partial) next.accessToken = encryptValue(partial.accessToken || '');
  if ('refreshToken' in partial) next.refreshToken = encryptValue(partial.refreshToken || '');
  if ('expiresAt' in partial) next.expiresAt = partial.expiresAt || 0;
  if ('accountEmail' in partial) next.accountEmail = partial.accountEmail || '';
  if ('accountName' in partial) next.accountName = partial.accountName || '';
  settings.drive = next;
  await writeSettings(settings);
}

async function refreshDriveToken(config) {
  if (!config.refreshToken) throw new Error('La sesión de Google expiró. Vuelve a conectar tu cuenta.');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: config.refreshToken,
      grant_type: 'refresh_token'
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error_description || data.error || 'No se pudo renovar la sesión de Google.');
  const expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
  await saveDriveConfig({ accessToken: data.access_token, expiresAt });
  return data.access_token;
}

async function driveAccessToken() {
  const config = await getDriveConfig();
  if (!config.clientId || !config.clientSecret) {
    throw new Error('Primero configura el Client ID y Client Secret de Google Drive.');
  }
  if (config.accessToken && config.expiresAt > Date.now() + 60000) return config.accessToken;
  return refreshDriveToken(config);
}

async function driveFetch(url, options = {}) {
  const token = await driveAccessToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    let message = `Google Drive respondió ${response.status}.`;
    try {
      const data = await response.json();
      message = data.error?.message || data.error_description || message;
    } catch {}
    throw new Error(message);
  }
  return response;
}

async function driveCreateFolder(name, parentId) {
  const metadata = {
    name,
    mimeType: 'application/vnd.google-apps.folder',
    ...(parentId ? { parents: [parentId] } : {})
  };
  const response = await driveFetch('https://www.googleapis.com/drive/v3/files?fields=id,name,webViewLink', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(metadata)
  });
  return response.json();
}

async function driveUploadFile(file, parentId) {
  const boundary = 'bugstudio_' + crypto.randomBytes(16).toString('hex');
  const metadata = JSON.stringify({ name: file.name, parents: [parentId] });
  const head = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n` +
    `--${boundary}\r\nContent-Type: ${file.mime}\r\n\r\n`,
    'utf8'
  );
  const tail = Buffer.from(`\r\n--${boundary}--`, 'utf8');
  const body = Buffer.concat([head, file.buffer, tail]);
  const response = await driveFetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body
  });
  return response.json();
}

function compareVersions(a, b) {
  const pa = String(a).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  }
  return 0;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1460,
    height: 930,
    minWidth: 1120,
    minHeight: 720,
    backgroundColor: '#0d1020',
    autoHideMenuBar: true,
    title: 'Bug Report Studio',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  // En Windows, tras un diálogo nativo o al volver desde otra app, la ventana
  // puede verse activa pero la página queda sin teclado. Al recuperar el foco
  // de la ventana se lo devolvemos también al contenido web.
  mainWindow.on('focus', () => {
    setImmediate(() => {
      if (mainWindow && !mainWindow.isDestroyed() && !mainWindow.webContents.isDestroyed()) {
        mainWindow.webContents.focus();
      }
    });
  });
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

function restoreKeyboardFocus() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
  if (!mainWindow.webContents.isDestroyed()) mainWindow.webContents.focus();
}

ipcMain.handle('app:focus', async () => {
  restoreKeyboardFocus();
  return true;
});

ipcMain.handle('app:get-info', async () => ({
  version: app.getVersion(),
  platform: process.platform,
  packaged: app.isPackaged,
  userData: app.getPath('userData')
}));

ipcMain.handle('shell:open-external', async (_event, url) => {
  if (!/^https:\/\//i.test(url)) throw new Error('Enlace no permitido.');
  await shell.openExternal(url);
  return true;
});

ipcMain.handle('report:save', async (_event, payload) => {
  const suggested = safeName(payload.report.title, 'reporte-bugs') + '.bugreport.json';
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Guardar reporte / Save report',
    defaultPath: path.join(app.getPath('documents'), suggested),
    filters: [{ name: 'Bug Report Studio', extensions: ['bugreport.json', 'json'] }]
  });
  restoreKeyboardFocus();
  if (result.canceled || !result.filePath) return { canceled: true };
  await fs.writeFile(result.filePath, JSON.stringify(payload.report, null, 2), 'utf8');
  return { canceled: false, filePath: result.filePath };
});

ipcMain.handle('report:open', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Abrir reporte / Open report',
    properties: ['openFile'],
    filters: [{ name: 'Bug Report Studio', extensions: ['bugreport.json', 'json'] }]
  });
  restoreKeyboardFocus();
  if (result.canceled || !result.filePaths[0]) return { canceled: true };
  const report = JSON.parse(await fs.readFile(result.filePaths[0], 'utf8'));
  return { canceled: false, filePath: result.filePaths[0], report };
});

ipcMain.handle('report:export', async (_event, payload) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Elegir dónde crear la carpeta / Choose export location',
    properties: ['openDirectory', 'createDirectory']
  });
  restoreKeyboardFocus();
  if (result.canceled || !result.filePaths[0]) return { canceled: true };
  const exported = await writeExportFolder(result.filePaths[0], payload.folderName, payload.report);
  return { canceled: false, ...exported };
});

ipcMain.handle('drive:status', async () => {
  const config = await getDriveConfig();
  return {
    configured: Boolean(config.clientId && config.clientSecret),
    connected: Boolean(config.refreshToken || (config.accessToken && config.expiresAt > Date.now())),
    accountEmail: config.accountEmail,
    accountName: config.accountName,
    clientId: config.clientId
  };
});

ipcMain.handle('drive:configure', async (_event, config) => {
  await saveDriveConfig({
    clientId: String(config.clientId || '').trim(),
    clientSecret: String(config.clientSecret || '').trim()
  });
  return { ok: true };
});

ipcMain.handle('drive:disconnect', async () => {
  await saveDriveConfig({ accessToken: '', refreshToken: '', expiresAt: 0, accountEmail: '', accountName: '' });
  return { ok: true };
});

ipcMain.handle('drive:connect', async () => {
  const config = await getDriveConfig();
  if (!config.clientId || !config.clientSecret) {
    throw new Error('Primero guarda el Client ID y el Client Secret de Google.');
  }
  const verifier = crypto.randomBytes(32).toString('base64url');
  const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
  const state = crypto.randomBytes(16).toString('hex');

  const authCode = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      const code = url.searchParams.get('code');
      const returnedState = url.searchParams.get('state');
      const error = url.searchParams.get('error');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><html lang="es"><meta charset="utf-8"><title>Bug Report Studio</title>
        <body style="font-family:Segoe UI,Arial,sans-serif;background:#0d1020;color:#fff;display:grid;place-items:center;height:100vh;margin:0">
        <main style="text-align:center"><h1>${error ? 'Conexión cancelada' : 'Cuenta conectada'}</h1>
        <p>${error ? 'Puedes cerrar esta ventana.' : 'Ya puedes volver a Bug Report Studio y cerrar esta ventana.'}</p></main></body></html>`);
      server.close();
      if (error) reject(new Error('Google canceló la conexión: ' + error));
      else if (!code || returnedState !== state) reject(new Error('Respuesta de Google no válida.'));
      else resolve({ code, redirectUri });
    });
    let redirectUri = '';
    server.listen(0, '127.0.0.1', async () => {
      const port = server.address().port;
      redirectUri = `http://127.0.0.1:${port}/oauth2callback`;
      const params = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid email profile https://www.googleapis.com/auth/drive',
        access_type: 'offline',
        prompt: 'select_account consent',
        state,
        code_challenge: challenge,
        code_challenge_method: 'S256'
      });
      await shell.openExternal('https://accounts.google.com/o/oauth2/v2/auth?' + params.toString());
    });
    server.on('error', reject);
    setTimeout(() => {
      try { server.close(); } catch {}
      reject(new Error('La conexión con Google tardó demasiado. Inténtalo otra vez.'));
    }, 5 * 60 * 1000).unref();
  });

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code: authCode.code,
      code_verifier: verifier,
      redirect_uri: authCode.redirectUri,
      grant_type: 'authorization_code'
    })
  });
  const token = await tokenResponse.json();
  if (!tokenResponse.ok) throw new Error(token.error_description || token.error || 'Google no entregó el token.');

  let accountEmail = '';
  let accountName = '';
  try {
    const infoResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${token.access_token}` }
    });
    const info = await infoResponse.json();
    accountEmail = info.email || '';
    accountName = info.name || '';
  } catch {}

  await saveDriveConfig({
    accessToken: token.access_token,
    refreshToken: token.refresh_token || config.refreshToken,
    expiresAt: Date.now() + (token.expires_in || 3600) * 1000,
    accountEmail,
    accountName
  });
  return { ok: true, accountEmail, accountName };
});

ipcMain.handle('drive:list-folders', async () => {
  const params = new URLSearchParams({
    q: "mimeType='application/vnd.google-apps.folder' and trashed=false",
    fields: 'files(id,name,modifiedTime,parents)',
    orderBy: 'modifiedTime desc',
    pageSize: '200',
    spaces: 'drive'
  });
  const response = await driveFetch('https://www.googleapis.com/drive/v3/files?' + params.toString());
  const data = await response.json();
  return data.files || [];
});

ipcMain.handle('drive:upload', async (_event, payload) => {
  let parentId = payload.parentId || '';
  if (payload.newParentName?.trim()) {
    const parent = await driveCreateFolder(payload.newParentName.trim(), '');
    parentId = parent.id;
  }
  const folder = await driveCreateFolder(payload.folderName, parentId);
  const files = await prepareExportFiles(payload.report);
  const uploaded = [];
  for (const file of files) {
    uploaded.push(await driveUploadFile(file, folder.id));
  }
  return {
    folderId: folder.id,
    folderName: folder.name,
    webViewLink: folder.webViewLink || `https://drive.google.com/drive/folders/${folder.id}`,
    files: uploaded.map((f) => f.name)
  };
});

ipcMain.handle('update:check', async (_event, repo) => {
  const cleanRepo = String(repo || '').trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '');
  if (!/^[\w.-]+\/[\w.-]+$/.test(cleanRepo)) {
    throw new Error('Escribe el repositorio como usuario/nombre.');
  }
  const response = await fetch(`https://api.github.com/repos/${cleanRepo}/releases/latest`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'BugReportStudio' }
  });
  if (response.status === 404) throw new Error('No encontré releases publicados en ese repositorio.');
  if (!response.ok) throw new Error(`GitHub respondió ${response.status}.`);
  const release = await response.json();
  const asset = (release.assets || []).find((a) => /win32-x64\.zip$/i.test(a.name))
    || (release.assets || []).find((a) => /\.zip$/i.test(a.name))
    || (release.assets || []).find((a) => /\.exe$/i.test(a.name));
  return {
    currentVersion: app.getVersion(),
    latestVersion: String(release.tag_name || '').replace(/^v/, ''),
    hasUpdate: compareVersions(release.tag_name, app.getVersion()) > 0,
    releaseName: release.name || release.tag_name,
    releaseUrl: release.html_url,
    notes: release.body || '',
    asset: asset ? { name: asset.name, url: asset.browser_download_url, size: asset.size } : null
  };
});

ipcMain.handle('update:install', async (event, payload) => {
  if (process.platform !== 'win32' || !app.isPackaged) {
    throw new Error('La instalación automática funciona en la app empaquetada para Windows.');
  }
  if (!payload?.asset?.url || !/\.zip$/i.test(payload.asset.name)) {
    throw new Error('La actualización debe publicarse como ZIP de la app portable.');
  }
  const tempDir = path.join(app.getPath('temp'), 'bug-report-studio-update-' + Date.now());
  await fs.mkdir(tempDir, { recursive: true });
  const zipPath = path.join(tempDir, safeName(payload.asset.name, 'update.zip'));
  event.sender.send('update:progress', { message: 'Descargando actualización…' });
  const response = await fetch(payload.asset.url, { headers: { 'User-Agent': 'BugReportStudio' } });
  if (!response.ok) throw new Error(`No se pudo descargar la actualización (${response.status}).`);
  await fs.writeFile(zipPath, Buffer.from(await response.arrayBuffer()));

  const appDir = path.dirname(process.execPath);
  const exeName = path.basename(process.execPath);
  const scriptPath = path.join(tempDir, 'actualizar.cmd');
  const launcherPath = path.join(tempDir, 'actualizar.vbs');
  const extractDir = path.join(tempDir, 'extracted');
  const logPath = path.join(app.getPath('temp'), 'bug-report-studio-update.log');
  const q = (value) => String(value).replace(/"/g, '');
  const script = [
    '@echo off',
    'setlocal EnableExtensions',
    `set "ZIP=${q(zipPath)}"`,
    `set "EXTRACT=${q(extractDir)}"`,
    `set "APPDIR=${q(appDir)}"`,
    `set "EXENAME=${q(exeName)}"`,
    `set "LOG=${q(logPath)}"`,
    'echo [%date% %time%] Iniciando actualizacion >> "%LOG%"',
    'ping -n 6 127.0.0.1 >nul',
    ':closed',
    'echo [%date% %time%] App cerrada, extrayendo >> "%LOG%"',
    'if not exist "%EXTRACT%" mkdir "%EXTRACT%"',
    'tar -xf "%ZIP%" -C "%EXTRACT%" >> "%LOG%" 2>&1',
    'if errorlevel 1 powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath $env:ZIP -DestinationPath $env:EXTRACT -Force" >> "%LOG%" 2>&1',
    'set "SRC="',
    'for /r "%EXTRACT%" %%F in (%EXENAME%) do if not defined SRC if exist "%%F" set "SRC=%%~dpF"',
    'if not defined SRC goto reopen',
    'echo [%date% %time%] Copiando desde %SRC% >> "%LOG%"',
    'robocopy "%SRC%." "%APPDIR%" /E /R:10 /W:1 /NFL /NDL /NJH /NJS >> "%LOG%" 2>&1',
    'echo [%date% %time%] Robocopy termino con codigo %errorlevel% >> "%LOG%"',
    'if exist "%APPDIR%\\BugReportStudio-win32-x64\\%EXENAME%" rd /s /q "%APPDIR%\\BugReportStudio-win32-x64"',
    ':reopen',
    'echo [%date% %time%] Reabriendo la app >> "%LOG%"',
    'start "" "%APPDIR%\\%EXENAME%"',
    'endlocal',
    ''
  ].join('\r\n');
  await fs.writeFile(scriptPath, script, 'utf8');
  const launcher = 'CreateObject("WScript.Shell").Run "cmd.exe /c ""' + scriptPath + '""", 0, False\r\n';
  await fs.writeFile(launcherPath, launcher, 'utf8');
  event.sender.send('update:progress', { message: 'Instalando y reiniciando…' });
  const child = spawn('wscript.exe', [launcherPath], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true
  });
  child.unref();
  setTimeout(() => app.quit(), 800);
  return { ok: true };
});
