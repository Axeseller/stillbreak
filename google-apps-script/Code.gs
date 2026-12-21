/**
 * Stillbreak pre-launch sign-ups -> Google Sheet.
 * Paste into Extensions > Apps Script of the sign-ups spreadsheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const SHEET_NAME = 'Registros';
const HEAD = ['codigo', 'numero', 'nombre', 'correo', 'telefono', 'pais', 'fecha', 'idioma', 'correo_enviado'];
const FIRST_NUMBER = 200;
const TZ = 'America/Mexico_City';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out({ ok: true, code: null }); // bot honeypot

    const name = String(d.name || '').trim().slice(0, 120);
    const email = String(d.email || '').trim().toLowerCase().slice(0, 160);
    const phone = String(d.phone || '').trim().slice(0, 24);
    const digits = phone.replace(/\D/g, '');
    const country = String(d.country || '').trim().toUpperCase();
    const lang = d.lang === 'en' ? 'en' : 'es';
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
        digits.length < 10 || !/^[A-Z]{3}$/.test(country)) {
      return out({ ok: false, error: 'invalid' });
    }

    const sh = sheet_();
    let n = FIRST_NUMBER;
    const last = sh.getLastRow();
    if (last > 1) {
      const rows = sh.getRange(2, 1, last - 1, HEAD.length).getValues();
      for (const r of rows) {
        if (String(r[3]).trim().toLowerCase() === email) return out({ ok: false, error: 'email' });
        if (String(r[4]).replace(/\D/g, '') === digits) return out({ ok: false, error: 'phone' });
        const num = Number(r[1]);
        if (num >= n) n = num + 1;
      }
    }

    const now = new Date();
    const code = n + '-' + country + '-' + Utilities.formatDate(now, TZ, 'ddMMyyyy');
    sh.appendRow([code, n, safe_(name), email, safe_(phone), country,
                  Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm'), lang, false]);
    return out({ ok: true, code: code });
  } catch (err) {
    return out({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, service: 'stillbreak-signups' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange('A:I').setNumberFormat('@'); // keep phones and codes as text
    sh.getRange('B:B').setNumberFormat('0');
  }
  return sh;
}

// Stop text that starts with = + - @ from being read as a formula.
function safe_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
