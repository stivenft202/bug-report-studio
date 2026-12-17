const fs = require('fs/promises');
const path = require('path');

function safeName(value, fallback = 'reporte') {
  const cleaned = String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || fallback;
}

function dataUrlToBuffer(dataUrl) {
  const match = /^data:([^;]+);base64,(.*)$/s.exec(dataUrl || '');
  if (!match) throw new Error('Imagen inválida / Invalid image');
  return { mime: match[1], buffer: Buffer.from(match[2], 'base64') };
}

function extensionForMime(mime) {
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}

function priorityLabel(priority, lang) {
  const labels = {
    alta: { es: 'Alta', en: 'High' },
    media: { es: 'Media', en: 'Medium' },
    baja: { es: 'Baja', en: 'Low' }
  };
  return labels[priority]?.[lang] || priority;
}

function statusLabel(status, lang) {
  const labels = {
    nuevo: { es: 'Nuevo', en: 'New' },
    revision: { es: 'En revisión', en: 'In review' },
    corregido: { es: 'Corregido', en: 'Fixed' },
    descartado: { es: 'Descartado', en: 'Discarded' }
  };
  return labels[status]?.[lang] || status;
}

function buildMarkdown(report, imageFiles) {
  const lines = [];
  lines.push(`# ${report.title || 'Reporte de bugs / Bug report'}`);
  lines.push('');
  lines.push(`- **Fecha y hora / Date and time:** ${report.savedAtDisplay || report.savedAt || ''}`);
  lines.push(`- **Total de bugs / Total bugs:** ${report.bugs.length}`);
  lines.push('');
  lines.push('## Texto general / General notes');
  lines.push('');
  lines.push(report.generalText?.trim() || '_Sin texto general. / No general notes._');
  lines.push('');
  lines.push('## Bugs en orden de atención / Bugs in attention order');
  lines.push('');
  report.bugs.forEach((bug, index) => {
    const number = String(index + 1).padStart(3, '0');
    lines.push(`### ${number}. ${bug.title?.trim() || `Bug ${index + 1}`}`);
    lines.push('');
    lines.push(`- **Prioridad / Priority:** ${priorityLabel(bug.priority, 'es')} / ${priorityLabel(bug.priority, 'en')}`);
    lines.push(`- **Estado / Status:** ${statusLabel(bug.status, 'es')} / ${statusLabel(bug.status, 'en')}`);
    lines.push(`- **Imagen / Image:** \`${imageFiles[index].annotated}\``);
    if (imageFiles[index].original) {
      lines.push(`- **Imagen original / Original image:** \`${imageFiles[index].original}\``);
    }
    lines.push('');
    lines.push(bug.description?.trim() || '_Sin descripción. / No description._');
    lines.push('');
    lines.push(`![Bug ${index + 1}](${imageFiles[index].annotated})`);
    lines.push('');
  });
  lines.push('---');
  lines.push('');
  lines.push('Generado con Bug Report Studio para revisión por un agente de Muse. / Generated with Bug Report Studio for review by a Muse agent.');
  lines.push('');
  return lines.join('\n');
}

async function prepareExportFiles(report) {
  const files = [];
  const imageFiles = [];
  report.bugs.forEach((bug, index) => {
    const number = String(index + 1).padStart(3, '0');
    const annotated = dataUrlToBuffer(bug.imageDataUrl);
    const annotatedName = `bug-${number}.${extensionForMime(annotated.mime)}`;
    files.push({ name: annotatedName, mime: annotated.mime, buffer: annotated.buffer });
    let originalName = '';
    if (bug.originalImageDataUrl && bug.originalImageDataUrl !== bug.imageDataUrl) {
      const original = dataUrlToBuffer(bug.originalImageDataUrl);
      originalName = `bug-${number}-original.${extensionForMime(original.mime)}`;
      files.push({ name: originalName, mime: original.mime, buffer: original.buffer });
    }
    imageFiles.push({ annotated: annotatedName, original: originalName });
  });

  const jsonReport = {
    ...report,
    bugs: report.bugs.map((bug, index) => {
      const { imageDataUrl, originalImageDataUrl, ...rest } = bug;
      return {
        ...rest,
        order: index + 1,
        imageFile: imageFiles[index].annotated,
        originalImageFile: imageFiles[index].original || null
      };
    })
  };

  files.push({
    name: 'reporte.md',
    mime: 'text/markdown',
    buffer: Buffer.from(buildMarkdown(report, imageFiles), 'utf8')
  });
  files.push({
    name: 'reporte.json',
    mime: 'application/json',
    buffer: Buffer.from(JSON.stringify(jsonReport, null, 2), 'utf8')
  });
  return files;
}

async function writeExportFolder(parentDir, folderName, report) {
  const folderPath = path.join(parentDir, safeName(folderName, 'reporte-bugs'));
  await fs.mkdir(folderPath, { recursive: true });
  const files = await prepareExportFiles(report);
  for (const file of files) {
    await fs.writeFile(path.join(folderPath, file.name), file.buffer);
  }
  return { folderPath, files: files.map((f) => f.name) };
}


module.exports = { safeName, buildMarkdown, prepareExportFiles, writeExportFolder };
