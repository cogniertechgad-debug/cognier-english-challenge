// Cognier Technology - free student registration counter
// Google Sheet मध्ये फक्त registrations ठेवले जातात. Individual learning progress नाही.
const ADMIN_EMAIL = "cogniertechgad@gmail.com";
const SHEET_NAME = "Students";

function getSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SHEET_ID");
  let ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Create/open a Google Sheet and bind this script to it.");
  props.setProperty("SHEET_ID", ss.getId());
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(["Registered At", "Name", "WhatsApp", "Device ID"]);
  }
  return sh;
}

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    if (p.action !== "register") return ContentService.createTextOutput("Invalid action");
    const name = String(p.name || "").trim().slice(0,70);
    const phone = String(p.phone || "").trim();
    const deviceId = String(p.deviceId || "").trim().slice(0,80);
    if (!name || !/^[6-9][0-9]{9}$/.test(phone) || !deviceId) return ContentService.createTextOutput("Invalid data");
    const sh = getSheet_();
    const values = sh.getDataRange().getValues();
    const exists = values.slice(1).some(row => String(row[3]) === deviceId);
    if (!exists) {
      sh.appendRow([new Date(), name, phone, deviceId]);
      try {
        MailApp.sendEmail(ADMIN_EMAIL, "New Cognier English Portal Student", 
          "New student registered.\\nName: " + name + "\\nWhatsApp: " + phone + "\\nDate: " + new Date());
      } catch (mailError) {}
    }
    return ContentService.createTextOutput("OK");
  } catch (err) {
    return ContentService.createTextOutput("ERROR: " + err.message);
  }
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (action === "count") {
    const sh = getSheet_();
    const count = Math.max(0, sh.getLastRow() - 1);
    const callback = String(e.parameter.callback || "").replace(/[^a-zA-Z0-9_$]/g, "");
    const payload = JSON.stringify({count: count});
    if (callback) return ContentService.createTextOutput(callback + "(" + payload + ");").setMimeType(ContentService.MimeType.JAVASCRIPT);
    return ContentService.createTextOutput(payload).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput("Cognier Technology registration service is running.");
}
