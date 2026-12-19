const translations = {
  es: {
    subtitle: 'Reportes visuales listos para tu agente de Muse ✨', unsaved: 'Sin guardar', open: 'Abrir', save: 'Guardar',
    export: 'Exportar carpeta', updates: 'ACTUALIZACIONES', report: 'Reporte', reportInfo: 'Información general', reportTitle: 'Título del reporte',
    reportTitlePlaceholder: 'Ej.: Bugs del nivel 3 — build 0.8.2', generalText: 'Texto general para todo el reporte',
    generalPlaceholder: 'Contexto, versión del juego, pasos generales, qué debe revisar primero el agente…',
    pasteTitle: 'Pega una captura aquí', pasteHelp: 'Usa Ctrl+V en cualquier parte de la app, arrastra imágenes o elige archivos. Cada imagen creará un bug editable.',
    chooseImages: 'Elegir imágenes', newBug: 'Nuevo bug', newBugNoImage: 'Crear bug sin captura', addScreenshot: '＋ Añadir captura', changeScreenshot: 'Cambiar captura', bugs: 'bugs', high: 'alta', selected: 'seleccionados',
    privacy: 'El reporte solo se guarda cuando pulsas Guardar. Nada se sube sin tu confirmación.',
    attentionOrder: 'Orden de atención', bugsTitle: 'Bugs del reporte', rows: 'Filas', grid: 'Grilla',
    selectAll: 'Seleccionar todo', selectNone: 'Ninguno', deleteSelected: 'Eliminar seleccionados',
    emptyTitle: 'Todavía no hay bugs', emptyHelp: 'Copia una captura del juego y pégala con Ctrl+V. Se abrirá enseguida para describirla, marcarla y darle prioridad.',
    bugEditor: 'Editor del bug', annotateTitle: 'Marca el problema en la imagen', color: 'Color', thickness: 'Grosor', textSize: 'Texto',
    editorHint: 'Con la herramienta T, haz clic sobre la imagen para escribir. Después puedes arrastrar el texto o hacer doble clic para editarlo.',
    bugTitle: 'Título corto del bug', bugTitlePlaceholder: 'Ej.: El personaje atraviesa la pared',
    bugDescription: 'Descripción específica', bugDescriptionPlaceholder: 'Qué pasa, cómo reproducirlo y qué debería ocurrir…',
    priority: 'Prioridad', highCap: 'Alta', mediumCap: 'Media', lowCap: 'Baja', status: 'Estado',
    statusNew: 'Nuevo', statusReview: 'En revisión', statusFixed: 'Corregido', statusDiscarded: 'Descartado',
    applyCrop: 'Aplicar recorte seleccionado', cancel: 'Cancelar', saveBug: 'Guardar bug',
    finalConfirmation: 'Confirmación final', saveReportTitle: 'Guardar reporte completo', dateTime: 'Fecha y hora',
    saveNote: 'La fecha y la hora, con minutos y segundos, se registrarán al confirmar. Todavía puedes editar el título.',
    keepEditing: 'Seguir editando', confirmSave: 'Confirmar y guardar',
    driveTitle: 'Subir carpeta del reporte', driveConfig: 'Configuración de conexión de Google',
    driveConfigHelp: 'Google exige registrar la app una sola vez. Pega aquí el Client ID y el Client Secret de tipo “Aplicación de escritorio”. Quedan guardados localmente y cifrados cuando Windows lo permite.',
    saveConfig: 'Guardar configuración', openGoogleConsole: 'Abrir Google Cloud Console',
    connectAccount: 'Conectar y elegir cuenta', disconnect: 'Desconectar', refreshFolders: 'Actualizar carpetas',
    existingFolder: 'Carpeta destino ya creada', driveRoot: 'Mi unidad (raíz)', newFolder: 'O crear una carpeta destino nueva',
    newFolderPlaceholder: 'Ej.: Reportes de bugs — Mi juego',
    driveUploadNote: 'Dentro se creará la carpeta del reporte con reporte.md, reporte.json y las imágenes numeradas.',
    close: 'Cerrar', uploadToDrive: 'Subir a Drive',
    updateTitle: 'Actualizar Bug Report Studio', githubRepo: 'Repositorio de GitHub',
    updateHelp: 'La app buscará la última release. Si hay una versión nueva, la descargará, se cerrará, la instalará y volverá a abrirse sola.',
    checkUpdate: 'Buscar actualización', installUpdate: 'Actualizar e instalar',
    editImage: '✎ Editar imagen', bugTitleCard: 'Título del bug', descriptionCard: 'Descripción específica del bug',
    moveUp: 'Subir', moveDown: 'Bajar', delete: 'Eliminar',
    needTitle: 'Escribe primero el título del reporte.', needBug: 'Agrega al menos un bug.',
    saved: 'Reporte guardado correctamente.', saveCanceled: 'Guardado cancelado. Tu reporte sigue en pantalla.',
    opened: 'Reporte abierto correctamente.', exported: 'Carpeta exportada: ', bugAdded: 'Bug agregado. Descríbelo y marca la imagen.', bugAddedNoImage: 'Bug creado. Escribe el título y la descripción; puedes añadir la captura después.', screenshotAdded: 'Captura añadida al bug.',
    bugsAdded: 'bugs agregados.', deleted: 'Bug eliminado.', deletedMany: 'bugs eliminados.',
    confirmDelete: '¿Eliminar este bug?', confirmDeleteMany: '¿Eliminar los bugs seleccionados?',
    driveNotConfigured: 'Falta configurar Google: abre “Configuración de conexión” y guarda tu Client ID y Client Secret.',
    driveConfiguredNotConnected: 'Google está configurado. Pulsa “Conectar y elegir cuenta”.',
    driveConnected: 'Conectado como', driveConfigSaved: 'Configuración de Google guardada.',
    driveUploaded: 'Reporte subido a Drive:', uploading: 'Subiendo a Drive…', connecting: 'Abriendo Google para elegir tu cuenta…',
    checkingUpdate: 'Buscando la última versión en GitHub…', upToDate: 'Ya tienes la versión más reciente.',
    updateAvailable: 'Hay una actualización disponible:', installing: 'Descargando e instalando… La app se cerrará y volverá a abrirse sola.',
    noAsset: 'La release no trae el ZIP portable de Windows.', cropApplied: 'Recorte aplicado.',
    textPrompt: 'Escribe el texto sobre la imagen', imageOnly: 'Pega o arrastra una imagen válida.'
  },
  en: {
    subtitle: 'Visual bug reports ready for your Muse agent ✨', unsaved: 'Unsaved', open: 'Open', save: 'Save',
    export: 'Export folder', updates: 'UPDATES', report: 'Report', reportInfo: 'General information', reportTitle: 'Report title',
    reportTitlePlaceholder: 'E.g.: Level 3 bugs — build 0.8.2', generalText: 'General notes for the whole report',
    generalPlaceholder: 'Context, game version, general steps, what the agent should check first…',
    pasteTitle: 'Paste a screenshot here', pasteHelp: 'Use Ctrl+V anywhere in the app, drag images, or choose files. Each image creates an editable bug.',
    chooseImages: 'Choose images', newBug: 'New bug', newBugNoImage: 'Create bug without screenshot', addScreenshot: '＋ Add screenshot', changeScreenshot: 'Change screenshot', bugs: 'bugs', high: 'high', selected: 'selected',
    privacy: 'The report is saved only when you press Save. Nothing is uploaded without your confirmation.',
    attentionOrder: 'Attention order', bugsTitle: 'Report bugs', rows: 'Rows', grid: 'Grid',
    selectAll: 'Select all', selectNone: 'None', deleteSelected: 'Delete selected',
    emptyTitle: 'No bugs yet', emptyHelp: 'Copy a game screenshot and paste it with Ctrl+V. It will open immediately so you can describe it, annotate it, and set its priority.',
    bugEditor: 'Bug editor', annotateTitle: 'Mark the problem on the image', color: 'Color', thickness: 'Thickness', textSize: 'Text',
    editorHint: 'With the T tool, click the image to write. You can later drag the text or double-click it to edit it.',
    bugTitle: 'Short bug title', bugTitlePlaceholder: 'E.g.: The character walks through the wall',
    bugDescription: 'Specific description', bugDescriptionPlaceholder: 'What happens, how to reproduce it, and what should happen…',
    priority: 'Priority', highCap: 'High', mediumCap: 'Medium', lowCap: 'Low', status: 'Status',
    statusNew: 'New', statusReview: 'In review', statusFixed: 'Fixed', statusDiscarded: 'Discarded',
    applyCrop: 'Apply selected crop', cancel: 'Cancel', saveBug: 'Save bug',
    finalConfirmation: 'Final confirmation', saveReportTitle: 'Save complete report', dateTime: 'Date and time',
    saveNote: 'The date and time, including minutes and seconds, will be recorded when you confirm. You can still edit the title.',
    keepEditing: 'Keep editing', confirmSave: 'Confirm and save',
    driveTitle: 'Upload report folder', driveConfig: 'Google connection settings',
    driveConfigHelp: 'Google requires registering the app once. Paste the Client ID and Client Secret for a “Desktop app”. They stay local and encrypted when Windows allows it.',
    saveConfig: 'Save settings', openGoogleConsole: 'Open Google Cloud Console',
    connectAccount: 'Connect and choose account', disconnect: 'Disconnect', refreshFolders: 'Refresh folders',
    existingFolder: 'Existing destination folder', driveRoot: 'My Drive (root)', newFolder: 'Or create a new destination folder',
    newFolderPlaceholder: 'E.g.: Bug reports — My game',
    driveUploadNote: 'The report folder will be created inside it with reporte.md, reporte.json, and numbered images.',
    close: 'Close', uploadToDrive: 'Upload to Drive',
    updateTitle: 'Update Bug Report Studio', githubRepo: 'GitHub repository',
    updateHelp: 'The app will check the latest release. If a new version exists, it will download it, close, install it, and reopen automatically.',
    checkUpdate: 'Check for updates', installUpdate: 'Update and install',
    editImage: '✎ Edit image', bugTitleCard: 'Bug title', descriptionCard: 'Specific bug description',
    moveUp: 'Move up', moveDown: 'Move down', delete: 'Delete',
    needTitle: 'Enter the report title first.', needBug: 'Add at least one bug by pasting a screenshot.',
    saved: 'Report saved successfully.', saveCanceled: 'Save canceled. Your report is still on screen.',
    opened: 'Report opened successfully.', exported: 'Folder exported: ', bugAdded: 'Bug added. Describe it and annotate the image.', bugAddedNoImage: 'Bug created. Write the title and description; you can add the screenshot later.', screenshotAdded: 'Screenshot added to the bug.',
    bugsAdded: 'bugs added.', deleted: 'Bug deleted.', deletedMany: 'bugs deleted.',
    confirmDelete: 'Delete this bug?', confirmDeleteMany: 'Delete the selected bugs?',
    driveNotConfigured: 'Google is not configured yet: open “Google connection settings” and save your Client ID and Client Secret.',
    driveConfiguredNotConnected: 'Google is configured. Press “Connect and choose account”.',
    driveConnected: 'Connected as', driveConfigSaved: 'Google settings saved.',
    driveUploaded: 'Report uploaded to Drive:', uploading: 'Uploading to Drive…', connecting: 'Opening Google so you can choose your account…',
    checkingUpdate: 'Checking GitHub for the latest version…', upToDate: 'You already have the latest version.',
    updateAvailable: 'An update is available:', installing: 'Downloading and installing… The app will close and reopen automatically.',
    noAsset: 'The release does not include the Windows portable ZIP.', cropApplied: 'Crop applied.',
    textPrompt: 'Write text on the image', imageOnly: 'Paste or drop a valid image.'
  }
};

const $ = (id) => document.getElementById(id);
const api = window.bugStudio || null;
const params = new URLSearchParams(location.search);

let lang = params.get('lang') || localStorage.getItem('bugStudio.lang') || 'es';
let theme = params.get('theme') || localStorage.getItem('bugStudio.theme') || 'dark';
let view = params.get('view') === 'grid' ? 'grid' : 'list';
let dirty = false;
let selected = new Set();
let latestUpdate = null;

let report = freshReport();

/* En Windows/Electron la ventana puede quedar visible y activa pero sin
   teclado tras un diálogo nativo o al volver desde otra aplicación. Al tocar
   un campo editable pedimos al proceso principal que devuelva el foco al
   contenido web; el foco del campo y el cursor se conservan. */
let focusReclaimTimer = null;
function reclaimKeyboardFocus() {
  if (!api?.focusWindow) return;
  clearTimeout(focusReclaimTimer);
  focusReclaimTimer = setTimeout(() => { api.focusWindow().catch(() => {}); }, 0);
}
window.addEventListener('focus', reclaimKeyboardFocus);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) reclaimKeyboardFocus();
});
document.addEventListener('pointerdown', (event) => {
  if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) reclaimKeyboardFocus();
}, true);
document.addEventListener('change', (event) => {
  // Selects y selector de color usan controles nativos en Windows.
  if (event.target.matches?.('select, input[type="color"], input[type="file"]')) reclaimKeyboardFocus();
}, true);

/* Confirmación dentro de la app. El confirm() nativo puede dejar toda la
   ventana sin escritura en Windows hasta cambiar de app y volver. */
let confirmResolver = null;
function confirmAction(message) {
  return new Promise((resolve) => {
    if (confirmResolver) confirmResolver(false);
    confirmResolver = resolve;
    $('confirmMessage').textContent = message;
    $('confirmNoBtn').textContent = t('cancel');
    $('confirmYesBtn').textContent = t('delete');
    openModal('confirmModal');
    setTimeout(() => $('confirmNoBtn').focus(), 30);
  });
}
function settleConfirm(value) {
  closeModal('confirmModal');
  const resolve = confirmResolver;
  confirmResolver = null;
  reclaimKeyboardFocus();
  if (resolve) resolve(value);
}

function freshReport() {
  return {
    id: uid(),
    title: '',
    generalText: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    savedAt: '',
    savedAtDisplay: '',
    language: lang,
    bugs: []
  };
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function t(key) {
  return translations[lang]?.[key] || translations.es[key] || key;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function formatDateTime(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function folderStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
}

function toast(message, type = '') {
  const el = $('toast');
  el.textContent = message;
  el.className = 'toast ' + type;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.add('hidden'), 4200);
}

function markDirty() {
  dirty = true;
  report.updatedAt = new Date().toISOString();
  $('dirtyBadge').classList.remove('hidden');
}

function markClean() {
  dirty = false;
  $('dirtyBadge').classList.add('hidden');
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('bugStudio.theme', theme);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  localStorage.setItem('bugStudio.lang', lang);
  $('langBtn').textContent = lang === 'es' ? 'EN' : 'ES';
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  report.language = lang;
  renderBugs();
}

function priorityText(priority) {
  return priority === 'alta' ? t('highCap') : priority === 'baja' ? t('lowCap') : t('mediumCap');
}

function statusOptions(current) {
  const options = [
    ['nuevo', t('statusNew')], ['revision', t('statusReview')],
    ['corregido', t('statusFixed')], ['descartado', t('statusDiscarded')]
  ];
  return options.map(([value, label]) =>
    `<option value="${value}" ${value === current ? 'selected' : ''}>${label}</option>`).join('');
}

function renderBugs() {
  const container = $('bugsContainer');
  const scrollTop = container.scrollTop;
  const active = document.activeElement;
  const activeCard = active?.closest?.('.bug-card');
  const focusState = activeCard && active.matches('.bug-title, .bug-description') ? {
    bugId: activeCard.dataset.id,
    selector: active.classList.contains('bug-title') ? '.bug-title' : '.bug-description',
    start: active.selectionStart,
    end: active.selectionEnd
  } : null;
  container.className = 'bugs-container ' + (view === 'grid' ? 'grid-view' : 'list-view');
  $('listViewBtn').classList.toggle('active', view === 'list');
  $('gridViewBtn').classList.toggle('active', view === 'grid');
  $('emptyState').classList.toggle('hidden', report.bugs.length > 0);
  container.classList.toggle('hidden', report.bugs.length === 0);

  $('statTotal').textContent = report.bugs.length;
  $('statHigh').textContent = report.bugs.filter((b) => b.priority === 'alta').length;
  $('statSelected').textContent = selected.size;
  $('deleteSelectedBtn').disabled = selected.size === 0;
  $('savedAtBadge').textContent = report.savedAtDisplay || '—';

  container.innerHTML = report.bugs.map((bug, index) => `
    <article class="bug-card ${selected.has(bug.id) ? 'selected' : ''}" data-id="${bug.id}">
      <div class="bug-select-wrap">
        <span class="bug-number">${index + 1}</span>
        <input class="bug-check" type="checkbox" ${selected.has(bug.id) ? 'checked' : ''} aria-label="Seleccionar bug ${index + 1}">
      </div>
      <div class="bug-thumb">
        <img src="${bug.imageDataUrl}" alt="Bug ${index + 1}">
        <span class="priority-ribbon ${bug.priority}">${priorityText(bug.priority)}</span>
        <button type="button" class="replace-image">${bug.isPlaceholder ? t('addScreenshot') : t('changeScreenshot')}</button>
        <button type="button" class="edit-image">${t('editImage')}</button>
      </div>
      <div class="bug-main">
        <input class="bug-title" type="text" value="${escapeHtml(bug.title)}" placeholder="${escapeHtml(t('bugTitleCard'))} ${index + 1}">
        <textarea class="bug-description" placeholder="${escapeHtml(t('descriptionCard'))}">${escapeHtml(bug.description)}</textarea>
      </div>
      <div class="bug-side">
        <div>
          <div class="mini-label">${t('priority')}</div>
          <div class="priority-picker">
            ${['alta', 'media', 'baja'].map((p) => `
              <button type="button" class="priority ${p} ${bug.priority === p ? 'active' : ''}" data-priority="${p}">${priorityText(p)}</button>`).join('')}
          </div>
        </div>
        <label>
          <span class="mini-label">${t('status')}</span>
          <select class="bug-status">${statusOptions(bug.status)}</select>
        </label>
        <div class="card-actions">
          <button type="button" class="move-up" ${index === 0 ? 'disabled' : ''} title="${t('moveUp')}">↑</button>
          <button type="button" class="move-down" ${index === report.bugs.length - 1 ? 'disabled' : ''} title="${t('moveDown')}">↓</button>
          <button type="button" class="delete-one" title="${t('delete')}">🗑</button>
        </div>
      </div>
    </article>`).join('');

  container.querySelectorAll('.bug-card').forEach((card) => {
    const bug = report.bugs.find((b) => b.id === card.dataset.id);
    if (!bug) return;
    card.querySelector('.bug-check').addEventListener('change', (event) => {
      event.target.checked ? selected.add(bug.id) : selected.delete(bug.id);
      renderBugs();
    });
    card.querySelector('.bug-title').addEventListener('input', (event) => { bug.title = event.target.value; markDirty(); });
    card.querySelector('.bug-description').addEventListener('input', (event) => { bug.description = event.target.value; markDirty(); });
    card.querySelector('.bug-status').addEventListener('change', (event) => { bug.status = event.target.value; markDirty(); });
    card.querySelectorAll('[data-priority]').forEach((button) => {
      button.addEventListener('click', () => { bug.priority = button.dataset.priority; markDirty(); renderBugs(); });
    });
    card.querySelector('.edit-image').addEventListener('click', () => openEditor(bug.id));
    card.querySelector('.replace-image').addEventListener('click', () => { replaceTargetId = bug.id; $('replaceImageInput').click(); });
    card.querySelector('.bug-thumb img').addEventListener('dblclick', () => openEditor(bug.id));
    card.querySelector('.move-up').addEventListener('click', () => moveBug(bug.id, -1));
    card.querySelector('.move-down').addEventListener('click', () => moveBug(bug.id, 1));
    card.querySelector('.delete-one').addEventListener('click', async () => {
      if (!(await confirmAction(t('confirmDelete')))) return;
      report.bugs = report.bugs.filter((b) => b.id !== bug.id);
      selected.delete(bug.id);
      markDirty(); renderBugs(); toast(t('deleted'), 'success');
    });
  });

  container.scrollTop = scrollTop;
  if (focusState) {
    const field = container.querySelector(`.bug-card[data-id="${focusState.bugId}"] ${focusState.selector}`);
    if (field) {
      field.focus({ preventScroll: true });
      try { field.setSelectionRange(focusState.start, focusState.end); } catch {}
      container.scrollTop = scrollTop;
    }
  }
}

function moveBug(id, direction) {
  const index = report.bugs.findIndex((b) => b.id === id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= report.bugs.length) return;
  [report.bugs[index], report.bugs[target]] = [report.bugs[target], report.bugs[index]];
  markDirty();
  renderBugs();
}

function createBug(imageDataUrl, isPlaceholder = false) {
  const bug = {
    id: uid(),
    title: '',
    description: '',
    priority: 'media',
    status: 'nuevo',
    createdAt: new Date().toISOString(),
    sourceImageDataUrl: imageDataUrl,
    originalImageDataUrl: imageDataUrl,
    baseImageDataUrl: imageDataUrl,
    imageDataUrl,
    annotations: [],
    isPlaceholder
  };
  report.bugs.push(bug);
  markDirty();
  renderBugs();
  return bug;
}

function placeholderImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 1280; canvas.height = 720;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 1280, 720);
  gradient.addColorStop(0, '#1b2140'); gradient.addColorStop(1, '#3b2a63');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1280, 720);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.setLineDash([18, 14]);
  ctx.strokeRect(48, 48, 1184, 624); ctx.setLineDash([]);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
  ctx.font = '800 64px system-ui, sans-serif';
  ctx.fillText(lang === 'en' ? 'No screenshot yet' : 'Sin captura todavía', 640, 345);
  ctx.font = '500 34px system-ui, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.78)';
  ctx.fillText(lang === 'en' ? 'Use “Add screenshot” on this bug' : 'Usa “Añadir captura” en este bug', 640, 405);
  return canvas.toDataURL('image/png');
}

function addEmptyBug() {
  const bug = createBug(placeholderImage(), true);
  toast(t('bugAddedNoImage'), 'success');
  requestAnimationFrame(() => {
    const card = document.querySelector(`.bug-card[data-id="${bug.id}"]`);
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card?.querySelector('.bug-title')?.focus();
  });
}

let replaceTargetId = null;

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function addImageFiles(files) {
  syncEditorDraft();
  const images = [...files].filter((file) => file.type.startsWith('image/'));
  if (!images.length) { toast(t('imageOnly'), 'error'); return; }
  let firstBug = null;
  for (const file of images) {
    const bug = createBug(await fileToDataUrl(file));
    if (!firstBug) firstBug = bug;
  }
  if (images.length === 1) {
    toast(t('bugAdded'), 'success');
    openEditor(firstBug.id);
  } else {
    toast(`${images.length} ${t('bugsAdded')}`, 'success');
  }
}

document.addEventListener('paste', async (event) => {
  // Si estás escribiendo y el portapapeles trae texto, ese Ctrl+V es para el
  // campo, aunque Windows también incluya una imagen en el portapapeles.
  const target = event.target;
  const pastedText = event.clipboardData?.getData('text/plain') || '';
  if (pastedText && target.closest?.('input, textarea, [contenteditable="true"]')) return;
  const files = [...(event.clipboardData?.files || [])].filter((f) => f.type.startsWith('image/'));
  const items = [...(event.clipboardData?.items || [])]
    .filter((item) => item.type.startsWith('image/'))
    .map((item) => item.getAsFile())
    .filter(Boolean);
  const images = files.length ? files : items;
  if (!images.length) return;
  event.preventDefault();
  await addImageFiles(images);
});

['dragenter', 'dragover'].forEach((name) => document.addEventListener(name, (event) => {
  event.preventDefault();
  $('pasteZone').classList.add('dragging');
}));
['dragleave', 'drop', 'dragend'].forEach((name) => document.addEventListener(name, (event) => {
  event.preventDefault();
  $('pasteZone').classList.remove('dragging');
}));
document.addEventListener('drop', async (event) => {
  if (event.dataTransfer?.files?.length) await addImageFiles(event.dataTransfer.files);
});

$('chooseImagesBtn').addEventListener('click', () => $('imageInput').click());
['newBugBtn', 'newBugToolbarBtn', 'emptyNewBugBtn'].forEach((id) => $(id).addEventListener('click', addEmptyBug));
$('replaceImageInput').addEventListener('change', async (event) => {
  const file = [...event.target.files].find((f) => f.type.startsWith('image/'));
  const bug = report.bugs.find((b) => b.id === replaceTargetId);
  event.target.value = '';
  replaceTargetId = null;
  if (!file || !bug) return;
  const dataUrl = await fileToDataUrl(file);
  bug.sourceImageDataUrl = dataUrl;
  bug.originalImageDataUrl = dataUrl;
  bug.baseImageDataUrl = dataUrl;
  bug.imageDataUrl = dataUrl;
  bug.annotations = [];
  bug.isPlaceholder = false;
  markDirty(); renderBugs(); toast(t('screenshotAdded'), 'success');
});
$('imageInput').addEventListener('change', async (event) => {
  await addImageFiles(event.target.files);
  event.target.value = '';
});
$('reportTitle').addEventListener('input', (event) => { report.title = event.target.value; markDirty(); });
$('generalText').addEventListener('input', (event) => { report.generalText = event.target.value; markDirty(); });
$('listViewBtn').addEventListener('click', () => { view = 'list'; renderBugs(); });
$('gridViewBtn').addEventListener('click', () => { view = 'grid'; renderBugs(); });
$('selectAllBtn').addEventListener('click', () => { selected = new Set(report.bugs.map((b) => b.id)); renderBugs(); });
$('selectNoneBtn').addEventListener('click', () => { selected.clear(); renderBugs(); });
$('deleteSelectedBtn').addEventListener('click', async () => {
  if (!selected.size || !(await confirmAction(t('confirmDeleteMany')))) return;
  const count = selected.size;
  report.bugs = report.bugs.filter((b) => !selected.has(b.id));
  selected.clear();
  markDirty(); renderBugs(); toast(`${count} ${t('deletedMany')}`, 'success');
});
$('themeBtn').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
$('langBtn').addEventListener('click', () => { lang = lang === 'es' ? 'en' : 'es'; applyLanguage(); });

function openModal(id) { $(id).classList.remove('hidden'); }
function closeModal(id) {
  if (id === 'editorModal') syncEditorDraft();
  $(id).classList.add('hidden');
  reclaimKeyboardFocus();
}
$('confirmYesBtn').addEventListener('click', () => settleConfirm(true));
$('confirmNoBtn').addEventListener('click', () => settleConfirm(false));
document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => closeModal(button.dataset.close));
});
document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('mousedown', (event) => {
    if (event.target === backdrop && backdrop.id !== 'editorModal') backdrop.classList.add('hidden');
  });
});

/* ---------------- Editor de imagen ---------------- */
const editor = {
  bugId: null,
  tool: 'brush',
  annotations: [],
  baseImageDataUrl: '',
  image: null,
  drawing: null,
  cropSelection: null,
  undoStack: [],
  redoStack: [],
  editingTextId: null,
  openSeq: 0
};

/* El título/descripción de la vista grande se guardan en el bug mientras se
   escribe, igual que en la vista previa. Así pasar a otro bug y volver nunca
   pierde el texto ni deja el editor apuntando a un borrador viejo. */
function syncEditorDraft() {
  if (!editor.bugId || $('editorModal').classList.contains('hidden')) return;
  const bug = report.bugs.find((b) => b.id === editor.bugId);
  if (!bug) return;
  bug.title = $('editorBugTitle').value;
  bug.description = $('editorBugDescription').value;
  bug.status = $('editorBugStatus').value;
  bug.priority = document.querySelector('#editorPriority .priority.active')?.dataset.priority || bug.priority;
  markDirty();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function openEditor(bugId) {
  const bug = report.bugs.find((b) => b.id === bugId);
  if (!bug) return;
  syncEditorDraft();
  const seq = ++editor.openSeq;
  editor.bugId = bugId;
  editor.annotations = structuredClone(bug.annotations || []);
  editor.baseImageDataUrl = bug.baseImageDataUrl || bug.originalImageDataUrl || bug.imageDataUrl;
  editor.undoStack = [];
  editor.redoStack = [];
  editor.cropSelection = null;
  editor.editingTextId = null;
  $('editorBugTitle').value = bug.title || '';
  $('editorBugDescription').value = bug.description || '';
  $('editorBugStatus').value = bug.status || 'nuevo';
  setEditorPriority(bug.priority || 'media');
  setTool('brush');
  openModal('editorModal');
  await loadEditorImage();
  if (seq !== editor.openSeq || editor.bugId !== bugId) return;
  reclaimKeyboardFocus();
  setTimeout(() => {
    if (seq === editor.openSeq && !$('editorModal').classList.contains('hidden')) $('editorBugTitle').focus();
  }, 80);
}

async function loadEditorImage() {
  const seq = editor.openSeq;
  const bugId = editor.bugId;
  const image = await loadImage(editor.baseImageDataUrl);
  if (seq !== editor.openSeq || bugId !== editor.bugId) return;
  editor.image = image;
  const maxSide = 1920;
  const scale = Math.min(1, maxSide / Math.max(editor.image.naturalWidth, editor.image.naturalHeight));
  const width = Math.max(1, Math.round(editor.image.naturalWidth * scale));
  const height = Math.max(1, Math.round(editor.image.naturalHeight * scale));
  for (const canvas of [$('baseCanvas'), $('annotationCanvas')]) {
    canvas.width = width;
    canvas.height = height;
  }
  fitEditorCanvases();
  drawBase();
  drawAnnotations();
  renderTextOverlay();
}

function fitEditorCanvases() {
  if (!editor.image) return;
  const stage = $('canvasStage');
  const rect = stage.getBoundingClientRect();
  const ratio = editor.image.naturalWidth / editor.image.naturalHeight;
  let width = rect.width;
  let height = width / ratio;
  if (height > rect.height) { height = rect.height; width = height * ratio; }
  for (const canvas of [$('baseCanvas'), $('annotationCanvas')]) {
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }
  renderTextOverlay();
}
window.addEventListener('resize', () => {
  if (!$('editorModal').classList.contains('hidden')) fitEditorCanvases();
});

function drawBase() {
  const canvas = $('baseCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (editor.image) ctx.drawImage(editor.image, 0, 0, canvas.width, canvas.height);
}

function drawAnnotation(ctx, annotation, width, height, includeText = false) {
  const sx = width / 1000;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (annotation.type === 'stroke' || annotation.type === 'eraser') {
    ctx.globalCompositeOperation = annotation.type === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = annotation.color;
    ctx.lineWidth = Math.max(1, annotation.size * sx);
    ctx.beginPath();
    annotation.points.forEach((point, index) => {
      const x = point.x * width, y = point.y * height;
      index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    if (annotation.points.length === 1) ctx.lineTo(annotation.points[0].x * width + .1, annotation.points[0].y * height + .1);
    ctx.stroke();
  } else if (annotation.type === 'arrow') {
    const x1 = annotation.from.x * width, y1 = annotation.from.y * height;
    const x2 = annotation.to.x * width, y2 = annotation.to.y * height;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = Math.max(14, annotation.size * sx * 3.2);
    ctx.strokeStyle = annotation.color;
    ctx.fillStyle = annotation.color;
    ctx.lineWidth = Math.max(1, annotation.size * sx);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
    ctx.closePath(); ctx.fill();
  } else if (annotation.type === 'circle') {
    const x = annotation.from.x * width, y = annotation.from.y * height;
    const w = (annotation.to.x - annotation.from.x) * width;
    const h = (annotation.to.y - annotation.from.y) * height;
    ctx.strokeStyle = annotation.color;
    ctx.lineWidth = Math.max(1, annotation.size * sx);
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, Math.abs(w / 2), Math.abs(h / 2), 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (annotation.type === 'text' && includeText) {
    const fontSize = annotation.fontSize * sx;
    ctx.font = `900 ${fontSize}px Inter, "Segoe UI", Arial, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.lineWidth = Math.max(3, fontSize / 7);
    ctx.strokeStyle = 'rgba(0,0,0,.82)';
    ctx.fillStyle = annotation.color;
    String(annotation.text).split('\n').forEach((line, index) => {
      const x = annotation.x * width;
      const y = annotation.y * height + index * fontSize * 1.12;
      ctx.strokeText(line, x, y);
      ctx.fillText(line, x, y);
    });
  }
  ctx.restore();
}

function drawAnnotations() {
  const canvas = $('annotationCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  editor.annotations.forEach((annotation) => drawAnnotation(ctx, annotation, canvas.width, canvas.height, false));
  if (editor.drawing) drawAnnotation(ctx, editor.drawing, canvas.width, canvas.height, false);
}

function canvasRect() { return $('annotationCanvas').getBoundingClientRect(); }
function pointerPoint(event) {
  const rect = canvasRect();
  return {
    x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
    y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
  };
}

function pushUndo() {
  editor.undoStack.push(JSON.stringify({ annotations: editor.annotations, baseImageDataUrl: editor.baseImageDataUrl }));
  if (editor.undoStack.length > 60) editor.undoStack.shift();
  editor.redoStack = [];
}

async function restoreEditorSnapshot(json) {
  const snapshot = JSON.parse(json);
  editor.annotations = snapshot.annotations;
  editor.baseImageDataUrl = snapshot.baseImageDataUrl;
  editor.cropSelection = null;
  $('applyCropBtn').classList.add('hidden');
  $('cropBox').classList.add('hidden');
  await loadEditorImage();
}

$('undoBtn').addEventListener('click', async () => {
  if (!editor.undoStack.length) return;
  editor.redoStack.push(JSON.stringify({ annotations: editor.annotations, baseImageDataUrl: editor.baseImageDataUrl }));
  await restoreEditorSnapshot(editor.undoStack.pop());
});
$('redoBtn').addEventListener('click', async () => {
  if (!editor.redoStack.length) return;
  editor.undoStack.push(JSON.stringify({ annotations: editor.annotations, baseImageDataUrl: editor.baseImageDataUrl }));
  await restoreEditorSnapshot(editor.redoStack.pop());
});
$('clearAnnotationsBtn').addEventListener('click', () => {
  if (!editor.annotations.length) return;
  pushUndo();
  editor.annotations = [];
  drawAnnotations();
  renderTextOverlay();
});

function setTool(tool) {
  editor.tool = tool;
  document.querySelectorAll('#toolGroup .tool').forEach((button) => {
    button.classList.toggle('active', button.dataset.tool === tool);
  });
  $('annotationCanvas').style.cursor = tool === 'text' ? 'text' : 'crosshair';
}
document.querySelectorAll('#toolGroup .tool').forEach((button) => {
  button.addEventListener('click', () => setTool(button.dataset.tool));
});
$('brushSize').addEventListener('input', (event) => { $('brushSizeValue').textContent = event.target.value; });
$('textSize').addEventListener('input', (event) => { $('textSizeValue').textContent = event.target.value; });

function setEditorPriority(priority) {
  document.querySelectorAll('#editorPriority .priority').forEach((button) => {
    button.classList.toggle('active', button.dataset.priority === priority);
  });
}
document.querySelectorAll('#editorPriority .priority').forEach((button) => {
  button.addEventListener('click', () => { setEditorPriority(button.dataset.priority); syncEditorDraft(); });
});
['editorBugTitle', 'editorBugDescription'].forEach((id) => {
  $(id).addEventListener('input', syncEditorDraft);
});
$('editorBugStatus').addEventListener('change', syncEditorDraft);

const annotationCanvas = $('annotationCanvas');
annotationCanvas.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  const point = pointerPoint(event);
  const color = $('brushColor').value;
  const size = Number($('brushSize').value);
  annotationCanvas.setPointerCapture(event.pointerId);

  if (editor.tool === 'text') {
    pushUndo();
    const annotation = {
      id: uid(), type: 'text', text: '', x: point.x, y: point.y,
      color, fontSize: Number($('textSize').value)
    };
    editor.annotations.push(annotation);
    editor.editingTextId = annotation.id;
    renderTextOverlay();
    return;
  }
  if (editor.tool === 'crop') {
    editor.drawing = { type: 'crop', from: point, to: point };
    updateCropBox();
    return;
  }
  pushUndo();
  if (editor.tool === 'brush' || editor.tool === 'eraser') {
    editor.drawing = { id: uid(), type: editor.tool === 'brush' ? 'stroke' : 'eraser', color, size, points: [point] };
  } else {
    editor.drawing = { id: uid(), type: editor.tool, color, size, from: point, to: point };
  }
  drawAnnotations();
});
annotationCanvas.addEventListener('pointermove', (event) => {
  if (!editor.drawing) return;
  const point = pointerPoint(event);
  if (editor.drawing.type === 'stroke' || editor.drawing.type === 'eraser') editor.drawing.points.push(point);
  else editor.drawing.to = point;
  if (editor.drawing.type === 'crop') updateCropBox();
  else drawAnnotations();
});
function endDrawing(event, cancelled = false) {
  try { annotationCanvas.releasePointerCapture(event.pointerId); } catch {}
  if (!editor.drawing) return;
  if (cancelled) {
    editor.drawing = null;
    $('cropBox').classList.add('hidden');
    drawAnnotations();
    return;
  }
  if (editor.drawing.type === 'crop') {
    const { from, to } = editor.drawing;
    const crop = {
      x: Math.min(from.x, to.x), y: Math.min(from.y, to.y),
      w: Math.abs(to.x - from.x), h: Math.abs(to.y - from.y)
    };
    editor.cropSelection = crop.w > .02 && crop.h > .02 ? crop : null;
    $('applyCropBtn').classList.toggle('hidden', !editor.cropSelection);
  } else {
    editor.annotations.push(editor.drawing);
  }
  editor.drawing = null;
  drawAnnotations();
}
annotationCanvas.addEventListener('pointerup', (event) => endDrawing(event, false));
annotationCanvas.addEventListener('pointercancel', (event) => endDrawing(event, true));

function updateCropBox() {
  if (!editor.drawing || editor.drawing.type !== 'crop') return;
  const stageRect = $('canvasStage').getBoundingClientRect();
  const rect = canvasRect();
  const { from, to } = editor.drawing;
  const left = rect.left - stageRect.left + Math.min(from.x, to.x) * rect.width;
  const top = rect.top - stageRect.top + Math.min(from.y, to.y) * rect.height;
  const box = $('cropBox');
  box.classList.remove('hidden');
  box.style.left = left + 'px';
  box.style.top = top + 'px';
  box.style.width = Math.abs(to.x - from.x) * rect.width + 'px';
  box.style.height = Math.abs(to.y - from.y) * rect.height + 'px';
}

$('applyCropBtn').addEventListener('click', async () => {
  if (!editor.cropSelection || !editor.image) return;
  pushUndo();
  const crop = editor.cropSelection;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(editor.image.naturalWidth * crop.w));
  canvas.height = Math.max(1, Math.round(editor.image.naturalHeight * crop.h));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(
    editor.image,
    editor.image.naturalWidth * crop.x, editor.image.naturalHeight * crop.y,
    editor.image.naturalWidth * crop.w, editor.image.naturalHeight * crop.h,
    0, 0, canvas.width, canvas.height
  );
  editor.baseImageDataUrl = canvas.toDataURL('image/png');
  const transformPoint = (p) => ({ x: (p.x - crop.x) / crop.w, y: (p.y - crop.y) / crop.h });
  editor.annotations = editor.annotations.map((annotation) => {
    const copy = structuredClone(annotation);
    if (copy.points) copy.points = copy.points.map(transformPoint);
    if (copy.from) copy.from = transformPoint(copy.from);
    if (copy.to) copy.to = transformPoint(copy.to);
    if (copy.type === 'text') {
      const p = transformPoint(copy); copy.x = p.x; copy.y = p.y;
      copy.fontSize = copy.fontSize / crop.w;
    }
    if (copy.size) copy.size = copy.size / crop.w;
    return copy;
  });
  editor.cropSelection = null;
  $('applyCropBtn').classList.add('hidden');
  $('cropBox').classList.add('hidden');
  await loadEditorImage();
  toast(t('cropApplied'), 'success');
});

function renderTextOverlay() {
  const overlay = $('textOverlay');
  overlay.innerHTML = '';
  if (!editor.image) return;
  const stageRect = $('canvasStage').getBoundingClientRect();
  const rect = canvasRect();
  const offsetX = rect.left - stageRect.left;
  const offsetY = rect.top - stageRect.top;
  editor.annotations.filter((a) => a.type === 'text').forEach((annotation) => {
    const el = document.createElement('div');
    el.className = 'annotation-text';
    el.style.left = (offsetX + annotation.x * rect.width) + 'px';
    el.style.top = (offsetY + annotation.y * rect.height) + 'px';
    el.style.color = annotation.color;
    el.style.fontSize = Math.max(12, annotation.fontSize * rect.width / 1000) + 'px';

    if (editor.editingTextId === annotation.id) {
      const textarea = document.createElement('textarea');
      textarea.value = annotation.text;
      textarea.placeholder = t('textPrompt');
      textarea.style.color = annotation.color;
      textarea.style.fontSize = Math.max(14, annotation.fontSize * rect.width / 1000) + 'px';
      el.appendChild(textarea);
      setTimeout(() => { textarea.focus(); textarea.select(); }, 30);
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        annotation.text = textarea.value.trim();
        if (!annotation.text) editor.annotations = editor.annotations.filter((a) => a.id !== annotation.id);
        editor.editingTextId = null;
        renderTextOverlay();
      };
      textarea.addEventListener('blur', finish);
      textarea.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); textarea.blur(); }
        if (event.key === 'Escape') { textarea.value = annotation.text; textarea.blur(); }
      });
    } else {
      el.textContent = annotation.text;
      el.title = 'Arrastrar para mover · Doble clic para editar';
      el.addEventListener('dblclick', (event) => {
        event.preventDefault();
        pushUndo();
        editor.editingTextId = annotation.id;
        renderTextOverlay();
      });
      el.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        pushUndo();
        const startX = event.clientX, startY = event.clientY;
        const original = { x: annotation.x, y: annotation.y };
        const move = (moveEvent) => {
          annotation.x = Math.min(1, Math.max(0, original.x + (moveEvent.clientX - startX) / rect.width));
          annotation.y = Math.min(1, Math.max(0, original.y + (moveEvent.clientY - startY) / rect.height));
          el.style.left = (offsetX + annotation.x * rect.width) + 'px';
          el.style.top = (offsetY + annotation.y * rect.height) + 'px';
        };
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', up);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
      });
    }
    overlay.appendChild(el);
  });
}

async function compositeImage(baseDataUrl, annotations) {
  const img = await loadImage(baseDataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const annotationCanvasEl = document.createElement('canvas');
  annotationCanvasEl.width = canvas.width;
  annotationCanvasEl.height = canvas.height;
  const actx = annotationCanvasEl.getContext('2d');
  annotations.forEach((annotation) => drawAnnotation(actx, annotation, canvas.width, canvas.height, true));
  ctx.drawImage(annotationCanvasEl, 0, 0);
  return canvas.toDataURL('image/png');
}

$('applyEditorBtn').addEventListener('click', async () => {
  const bug = report.bugs.find((b) => b.id === editor.bugId);
  if (!bug) return;
  if (editor.editingTextId) {
    const textarea = document.querySelector('.annotation-text textarea');
    if (textarea) textarea.blur();
  }
  bug.title = $('editorBugTitle').value.trim();
  bug.description = $('editorBugDescription').value;
  bug.status = $('editorBugStatus').value;
  bug.priority = document.querySelector('#editorPriority .priority.active')?.dataset.priority || 'media';
  bug.annotations = structuredClone(editor.annotations.filter((a) => a.type !== 'text' || a.text.trim()));
  bug.baseImageDataUrl = editor.baseImageDataUrl;
  bug.originalImageDataUrl = bug.sourceImageDataUrl || bug.originalImageDataUrl;
  bug.imageDataUrl = await compositeImage(editor.baseImageDataUrl, bug.annotations);
  markDirty();
  closeModal('editorModal');
  renderBugs();
  toast(t('saved'), 'success');
});

/* ---------------- Guardar / abrir / exportar ---------------- */
function validateReport(requireBugs = true) {
  report.title = $('reportTitle').value.trim();
  report.generalText = $('generalText').value;
  if (!report.title) { toast(t('needTitle'), 'error'); $('reportTitle').focus(); return false; }
  if (requireBugs && !report.bugs.length) { toast(t('needBug'), 'error'); return false; }
  return true;
}

let saveClockTimer = null;
$('saveBtn').addEventListener('click', () => {
  if (!validateReport(true)) return;
  $('confirmTitle').value = report.title;
  $('confirmCount').textContent = report.bugs.length;
  const updateClock = () => { $('confirmDate').textContent = formatDateTime(); };
  updateClock();
  clearInterval(saveClockTimer);
  saveClockTimer = setInterval(updateClock, 1000);
  openModal('saveModal');
  setTimeout(() => $('confirmTitle').focus(), 60);
});

$('confirmSaveBtn').addEventListener('click', async () => {
  const title = $('confirmTitle').value.trim();
  if (!title) { toast(t('needTitle'), 'error'); return; }
  clearInterval(saveClockTimer);
  const now = new Date();
  report.title = title;
  $('reportTitle').value = title;
  report.savedAt = now.toISOString();
  report.savedAtDisplay = formatDateTime(now);
  report.updatedAt = now.toISOString();
  closeModal('saveModal');
  try {
    if (api) {
      const result = await api.saveReport({ report });
      if (result.canceled) { toast(t('saveCanceled')); renderBugs(); return; }
    } else {
      downloadBlob(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }), `${report.title}.bugreport.json`);
    }
    markClean();
    renderBugs();
    toast(t('saved'), 'success');
  } catch (error) {
    toast(error.message, 'error');
  }
});

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$('openBtn').addEventListener('click', async () => {
  try {
    if (!api) { toast('Abrir reportes está disponible en la app de Windows.', 'error'); return; }
    const result = await api.openReport();
    if (result.canceled) return;
    if (!result.report || !Array.isArray(result.report.bugs)) throw new Error('Archivo de reporte no válido.');
    report = result.report;
    selected.clear();
    $('reportTitle').value = report.title || '';
    $('generalText').value = report.generalText || '';
    markClean();
    renderBugs();
    toast(t('opened'), 'success');
  } catch (error) {
    toast(error.message, 'error');
  }
});

function exportFolderName() {
  return `${report.title} — ${folderStamp()}`;
}

$('exportBtn').addEventListener('click', async () => {
  if (!validateReport(true)) return;
  if (!report.savedAt) {
    const now = new Date();
    report.savedAt = now.toISOString();
    report.savedAtDisplay = formatDateTime(now);
  }
  try {
    if (!api) { toast('La exportación de carpeta está disponible en la app de Windows.', 'error'); return; }
    const result = await api.exportReport({ report, folderName: exportFolderName() });
    if (result.canceled) return;
    renderBugs();
    toast(t('exported') + result.folderPath, 'success');
  } catch (error) {
    toast(error.message, 'error');
  }
});

/* ---------------- Google Drive ---------------- */
async function refreshDriveStatus() {
  if (!api) {
    $('driveStatus').textContent = 'Google Drive está disponible en la app de Windows.';
    return null;
  }
  const status = await api.driveStatus();
  $('driveClientId').value = status.clientId || '';
  $('disconnectDriveBtn').classList.toggle('hidden', !status.connected);
  $('refreshFoldersBtn').classList.toggle('hidden', !status.connected);
  $('driveConfigDetails').open = !status.configured;
  if (!status.configured) $('driveStatus').textContent = t('driveNotConfigured');
  else if (!status.connected) $('driveStatus').textContent = t('driveConfiguredNotConnected');
  else $('driveStatus').innerHTML = `<strong>${t('driveConnected')} ${escapeHtml(status.accountName || '')}</strong><br>${escapeHtml(status.accountEmail || '')}`;
  return status;
}

async function refreshDriveFolders() {
  if (!api) return;
  const status = await api.driveStatus();
  if (!status.connected) return;
  const folders = await api.driveListFolders();
  const select = $('driveParentSelect');
  select.innerHTML = `<option value="">${t('driveRoot')}</option>` + folders.map((folder) =>
    `<option value="${folder.id}">${escapeHtml(folder.name)}</option>`).join('');
}

$('driveBtn').addEventListener('click', async () => {
  if (!validateReport(true)) return;
  openModal('driveModal');
  try {
    await refreshDriveStatus();
    await refreshDriveFolders();
  } catch (error) { toast(error.message, 'error'); }
});
$('saveDriveConfigBtn').addEventListener('click', async () => {
  try {
    await api.driveConfigure({
      clientId: $('driveClientId').value,
      clientSecret: $('driveClientSecret').value
    });
    $('driveClientSecret').value = '';
    await refreshDriveStatus();
    toast(t('driveConfigSaved'), 'success');
  } catch (error) { toast(error.message, 'error'); }
});
$('googleConsoleBtn').addEventListener('click', async () => {
  const url = 'https://console.cloud.google.com/apis/credentials';
  if (api) await api.openExternal(url); else window.open(url, '_blank');
});
$('connectDriveBtn').addEventListener('click', async () => {
  try {
    toast(t('connecting'));
    await api.driveConnect();
    await refreshDriveStatus();
    await refreshDriveFolders();
    toast(t('driveConnected'), 'success');
  } catch (error) { toast(error.message, 'error'); }
});
$('disconnectDriveBtn').addEventListener('click', async () => {
  await api.driveDisconnect();
  await refreshDriveStatus();
});
$('refreshFoldersBtn').addEventListener('click', async () => {
  try { await refreshDriveFolders(); } catch (error) { toast(error.message, 'error'); }
});
$('uploadDriveBtn').addEventListener('click', async () => {
  if (!validateReport(true)) return;
  if (!report.savedAt) {
    const now = new Date();
    report.savedAt = now.toISOString();
    report.savedAtDisplay = formatDateTime(now);
  }
  const button = $('uploadDriveBtn');
  button.disabled = true;
  button.textContent = t('uploading');
  try {
    const result = await api.driveUpload({
      report,
      folderName: exportFolderName(),
      parentId: $('driveParentSelect').value,
      newParentName: $('driveNewParent').value.trim()
    });
    const box = $('driveResult');
    box.classList.remove('hidden');
    box.innerHTML = `${t('driveUploaded')} <a href="${result.webViewLink}" target="_blank" rel="noreferrer">${escapeHtml(result.folderName)}</a>`;
    renderBugs();
    toast(t('driveUploaded') + ' ' + result.folderName, 'success');
  } catch (error) {
    toast(error.message, 'error');
  } finally {
    button.disabled = false;
    button.textContent = t('uploadToDrive');
  }
});

/* ---------------- Actualizaciones GitHub ---------------- */
$('updateBtn').addEventListener('click', () => {
  $('githubRepo').value = localStorage.getItem('bugStudio.githubRepo') || 'stivenft202/bug-report-studio';
  openModal('updateModal');
});
$('checkUpdateBtn').addEventListener('click', async () => {
  const repo = $('githubRepo').value.trim();
  localStorage.setItem('bugStudio.githubRepo', repo);
  $('updateStatus').textContent = t('checkingUpdate');
  $('installUpdateBtn').classList.add('hidden');
  try {
    if (!api) throw new Error('Las actualizaciones están disponibles en la app de Windows.');
    latestUpdate = await api.checkUpdate(repo);
    if (!latestUpdate.hasUpdate) {
      $('updateStatus').innerHTML = `<strong>${t('upToDate')}</strong><br>v${escapeHtml(latestUpdate.currentVersion)}`;
    } else if (!latestUpdate.asset) {
      $('updateStatus').innerHTML = `<strong>${t('updateAvailable')} v${escapeHtml(latestUpdate.latestVersion)}</strong><br>${t('noAsset')}`;
    } else {
      $('updateStatus').innerHTML = `<strong>${t('updateAvailable')} v${escapeHtml(latestUpdate.latestVersion)}</strong><br>${escapeHtml(latestUpdate.asset.name)}`;
      $('installUpdateBtn').classList.remove('hidden');
    }
  } catch (error) {
    $('updateStatus').textContent = error.message;
    toast(error.message, 'error');
  }
});
$('installUpdateBtn').addEventListener('click', async () => {
  if (!latestUpdate?.asset) return;
  $('updateStatus').textContent = t('installing');
  $('installUpdateBtn').disabled = true;
  try {
    await api.installUpdate({ asset: latestUpdate.asset });
  } catch (error) {
    $('updateStatus').textContent = error.message;
    $('installUpdateBtn').disabled = false;
    toast(error.message, 'error');
  }
});
if (api?.onUpdateProgress) {
  api.onUpdateProgress((data) => { $('updateStatus').textContent = data.message; });
}

/* ---------------- Demo para capturas y pruebas ---------------- */
function demoImage(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280; canvas.height = 720;
  const ctx = canvas.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  if (kind === 0) { sky.addColorStop(0, '#171344'); sky.addColorStop(1, '#5b2a86'); }
  if (kind === 1) { sky.addColorStop(0, '#062b3a'); sky.addColorStop(1, '#0d7a6f'); }
  if (kind === 2) { sky.addColorStop(0, '#3a1028'); sky.addColorStop(1, '#b23a48'); }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 90; i++) ctx.fillRect((i * 173) % 1280, (i * 97) % 430, 3, 3);
  ctx.fillStyle = kind === 1 ? '#0b3d35' : '#24143f';
  ctx.beginPath(); ctx.moveTo(0, 560);
  for (let x = 0; x <= 1280; x += 160) ctx.lineTo(x, 500 + Math.sin(x / 130 + kind) * 55);
  ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
  ctx.fillStyle = '#111827'; ctx.fillRect(0, 620, 1280, 100);
  ctx.fillStyle = '#2dd4bf'; ctx.fillRect(0, 620, 1280, 8);
  // Plataformas y puerta
  ctx.fillStyle = '#312e81'; ctx.fillRect(150, 500, 300, 28); ctx.fillRect(720, 420, 330, 28);
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(980, 250, 110, 170);
  ctx.fillStyle = '#78350f'; ctx.fillRect(1000, 275, 70, 145);
  ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(1052, 350, 7, 0, Math.PI * 2); ctx.fill();
  // Personaje
  const px = kind === 0 ? 520 : kind === 1 ? 350 : 820;
  const py = kind === 0 ? 545 : kind === 1 ? 425 : 345;
  ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(px, py - 72, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2563eb'; ctx.fillRect(px - 28, py - 38, 56, 76);
  ctx.fillStyle = '#1e293b'; ctx.fillRect(px - 28, py + 38, 22, 42); ctx.fillRect(px + 8, py + 38, 22, 42);
  ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(px - 12, py - 78, 5, 0, Math.PI * 2); ctx.arc(px + 13, py - 78, 5, 0, Math.PI * 2); ctx.fill();
  // HUD
  ctx.fillStyle = 'rgba(2,6,23,.72)'; ctx.fillRect(34, 30, 330, 76);
  ctx.fillStyle = '#fff'; ctx.font = '900 30px Arial'; ctx.fillText(kind === 0 ? 'NIVEL 3 · CUEVA' : kind === 1 ? 'BOSQUE · ZONA 2' : 'CASTILLO · JEFE', 58, 78);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(58, 88, 210, 10);
  ctx.fillStyle = '#22c55e'; ctx.fillRect(58, 88, kind === 2 ? 62 : 168, 10);
  if (kind === 2) {
    ctx.fillStyle = 'rgba(127,29,29,.9)'; ctx.fillRect(430, 120, 420, 86);
    ctx.fillStyle = '#fff'; ctx.font = '900 34px Arial'; ctx.fillText('¡ERROR DE COLISIÓN!', 478, 174);
  }
  return canvas.toDataURL('image/png');
}

async function loadDemo() {
  report.title = 'Bugs del nivel 3 — build 0.8.2';
  report.generalText = 'Probé la build 0.8.2 en Windows. Revisa primero los bugs de prioridad alta; las capturas ya traen el problema marcado.';
  $('reportTitle').value = report.title;
  $('generalText').value = report.generalText;
  const samples = [
    ['El personaje atraviesa la pared', 'Al correr contra la pared derecha de la cueva, el personaje la atraviesa y cae fuera del mapa. Pasa siempre si lleva velocidad máxima.', 'alta', 'nuevo'],
    ['La puerta no abre con la llave', 'Tengo la llave dorada en el inventario, pero al pulsar E frente a la puerta no ocurre nada y no aparece el mensaje de interacción.', 'media', 'revision'],
    ['La barra de vida no se actualiza', 'Después del golpe del jefe, la vida baja en el inventario pero la barra del HUD se queda igual hasta cambiar de zona.', 'baja', 'nuevo']
  ];
  for (let i = 0; i < samples.length; i++) {
    const bug = createBug(demoImage(i));
    [bug.title, bug.description, bug.priority, bug.status] = samples[i];
    if (i === 0) {
      bug.annotations = [
        { id: uid(), type: 'circle', color: '#ff3860', size: 7, from: { x: .36, y: .55 }, to: { x: .48, y: .86 } },
        { id: uid(), type: 'arrow', color: '#ffc857', size: 7, from: { x: .62, y: .42 }, to: { x: .45, y: .65 } },
        { id: uid(), type: 'text', color: '#ffffff', fontSize: 38, x: .55, y: .34, text: 'Atraviesa aquí' }
      ];
      bug.imageDataUrl = await compositeImage(bug.baseImageDataUrl, bug.annotations);
    }
  }
  markClean();
  renderBugs();
  if (params.get('editor') === '1') await openEditor(report.bugs[0].id);
  document.body.dataset.demoReady = 'true';
}

(async function init() {
  applyTheme();
  applyLanguage();
  if (api) {
    try {
      const info = await api.getInfo();
      $('versionBadge').textContent = 'v' + info.version;
    } catch {}
  }
  if (params.get('demo') === '1') await loadDemo();
})();
