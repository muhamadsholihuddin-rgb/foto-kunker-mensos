// Foto Kunker Mensos — unggah foto langsung ke folder Drive
const FOLDER_ID = '19y6HbUJaajauPVHPN2r6jnExsXtDdDlS'; // Gallery Kunker Mensos 28 Nov 2026

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Foto Kunker Mensos')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function uploadFoto(base64, mimeType, namaPengirim) {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const stamp = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd-HHmmss');
  const nama = 'Foto_' + stamp + (namaPengirim ? '_' + namaPengirim.replace(/[^A-Za-z0-9 _-]/g, '') : '') + '.jpg';
  const blob = Utilities.newBlob(Utilities.base64Decode(base64), mimeType || 'image/jpeg', nama);
  const file = folder.createFile(blob);
  return { ok: true, name: file.getName(), url: file.getUrl() };
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const res = uploadFoto(data.base64, 'image/jpeg', data.nama || '');
    return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}
