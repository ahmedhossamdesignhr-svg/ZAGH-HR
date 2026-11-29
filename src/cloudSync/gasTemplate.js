// Auto-migrated from the original monolithic index.html <script> block.


    // Cloud Sync + MailApp Apps Script Modal
    export const GAS_ENTERPRISE_CODE = `function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('HR_DB') || ss.insertSheet('HR_DB');
  return ContentService.createTextOutput(sh.getRange('A1').getValue() || '{"payload":null}').setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  if (data.action === 'sendEmail' && data.to) {
    MailApp.sendEmail({ to: data.to, subject: data.subject, body: data.body });
    return ContentService.createTextOutput('{"status":"sent"}').setMimeType(ContentService.MimeType.JSON);
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('HR_DB') || ss.insertSheet('HR_DB');
  sh.getRange('A1').setValue(e.postData.contents);
  sh.getRange('B1').setValue(new Date().toISOString());
  if (data && data.payload) syncAllSheets_(ss, data.payload);
  return ContentService.createTextOutput('{"status":"ok"}').setMimeType(ContentService.MimeType.JSON);
}

function syncAllSheets_(ss, p) {
  var empMap = {};
  (p.employees || []).forEach(function(e) { empMap[e.id] = e.name; });

  // 1) دليل الموظفين
  var empSh = ss.getSheetByName('دليل الموظفين') || ss.insertSheet('دليل الموظفين');
  if (p.employees && p.employees.length) {
    empSh.getRange(2, 1, Math.max(empSh.getLastRow(), 2), 12).clearContent();
    var empRows = p.employees.map(function(e) {
      return [e.code, e.name, e.title, e.dept, e.grade, e.contractType, e.workMode, e.hireDate, e.contractEnd, e.grossSalary, e.insWage, e.status];
    });
    empSh.getRange(2, 1, empRows.length, 12).setValues(empRows);
  }

  // 2) سجل البصمة و GPS
  var gpsSh = ss.getSheetByName('البصمة و GPS') || ss.insertSheet('البصمة و GPS');
  if (gpsSh.getLastRow() === 0) gpsSh.appendRow(['التاريخ','الموظف','الحركة','الوقت','الوسيلة','المسافة (متر)','حالة GPS','التأخير (دقيقة)']);
  if (p.attendanceLogs && p.attendanceLogs.length) {
    if (gpsSh.getLastRow() > 1) gpsSh.getRange(2, 1, gpsSh.getLastRow() - 1, 8).clearContent();
    var gpsRows = p.attendanceLogs.map(function(l) {
      return [l.date, empMap[l.empId] || 'موظف', l.type, l.time, l.method, l.distance, l.geoStatus, l.lateMins];
    });
    gpsSh.getRange(2, 1, gpsRows.length, 8).setValues(gpsRows);
  }

  // 3) التوظيف (ATS)
  var atsSh = ss.getSheetByName('التوظيف (ATS)') || ss.insertSheet('التوظيف (ATS)');
  if (p.candidates && p.candidates.length) {
    if (atsSh.getLastRow() > 1) atsSh.getRange(2, 1, atsSh.getLastRow() - 1, 7).clearContent();
    var atsRows = p.candidates.map(function(c) {
      return [c.name, c.role, c.stage, c.score, c.redFlag ? 'نعم' : 'لا', c.source, c.expectedSalary];
    });
    atsSh.getRange(2, 1, atsRows.length, 7).setValues(atsRows);
  }

  // 4) الإجازات والحضور
  var lvSh = ss.getSheetByName('الإجازات والحضور') || ss.insertSheet('الإجازات والحضور');
  if (p.leaveRequests && p.leaveRequests.length) {
    var lvRows = p.leaveRequests.map(function(r) {
      return [empMap[r.empId] || 'موظف', r.type, r.days, r.from, r.to, r.reason, r.status];
    });
    lvSh.getRange(3, 1, lvRows.length, 7).setValues(lvRows);
  }

  // 5) مركز الصلاحيات
  var rbacSh = ss.getSheetByName('مركز الصلاحيات') || ss.insertSheet('مركز الصلاحيات');
  if (p.users && p.users.length) {
    var uRows = p.users.map(function(u) {
      return [u.name, u.email, u.role, u.active ? 'نشط' : 'معطّل',
        u.actions.canAddEmp ? 'نعم' : 'لا', u.actions.canEditEmp ? 'نعم' : 'لا',
        u.actions.canDeleteEmp ? 'نعم' : 'لا', u.actions.canManageGeo ? 'نعم' : 'لا',
        u.actions.canViewPayroll ? 'نعم' : 'لا', u.actions.canSendEmails ? 'نعم' : 'لا'];
    });
    rbacSh.getRange(2, 1, uRows.length, 10).setValues(uRows);
  }
}`;


    export const SUPABASE_SQL_SCHEMA = `-- ZAGH HR Enterprise PostgreSQL + RLS Schema (Supabase)
CREATE TABLE IF NOT EXISTS public.zagh_hr_state (
  id TEXT PRIMARY KEY DEFAULT 'main',
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.zagh_hr_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated HR Access" ON public.zagh_hr_state
  FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'anon');`;

