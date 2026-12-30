// Paste this into the signup sheet: Extensions > Apps Script.
// Full steps are in README.md, under "Connect the email signup".

function doPost(e) {
  const reply = (data) =>
    ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const { email, secret } = JSON.parse(e.postData.contents);
    const expected = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!expected || secret !== expected) return reply({ ok: false });

    lock.waitLock(10000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName("Signups") || book.insertSheet("Signups");
    if (sheet.getLastRow() === 0) sheet.appendRow(["Email", "Signed up"]);

    const saved = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues().flat();
    if (!saved.includes(email)) sheet.appendRow([email, new Date()]);
    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}
