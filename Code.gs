/**
 * PhysiQ backend (pretest/posttest results + chapter/semester test attempts).
 *
 * What this does: receives the student results PhysiQ sends and keeps them in
 * this spreadsheet. Students can only SEND their own results; reading results
 * back (the Teacher Dashboard) needs the teacher data key, which is kept in
 * this script's Script Properties and never in index.html (the site is public).
 *
 * SETUP (one-time, about 3 minutes):
 *  1. Create a new Google Sheet (any name, e.g. "PhysiQ Results").
 *  2. In the Sheet: Extensions -> Apps Script.
 *  3. Delete anything in the editor and paste this whole file in.
 *  4. Click Deploy -> New deployment -> type "Web app".
 *       - Execute as: Me
 *       - Who has access: Anyone
 *  5. Click Deploy, authorize when prompted, then copy the Web app URL
 *     it gives you (ends in /exec).
 *  6. Send that URL back to Claude (or paste it yourself into index.html,
 *     replacing PASTE_WEBAPP_URL_HERE on the GAS_WEBAPP_URL line near the
 *     top of the <script> block) and republish the site.
 *
 * UPDATE (chapter & semester tests): after pasting this newer version into your
 * existing script, you MUST redeploy: Deploy -> Manage deployments -> pencil icon
 * -> Version: New version -> Deploy. The URL stays the same. It adds:
 *   - a readable "Tests" sheet (one row per chapter/semester test attempt),
 *   - a readable "ResearchTable" sheet (one row per pretest/posttest),
 *   - safe handling of many students submitting at the same time,
 *   - storage of values longer than one cell (Google limits a cell to 50,000 characters).
 *   - an e-mail to the teacher each time a student finishes a test (see NOTIFY / TEACHER_EMAIL below;
 *     run authorizeMail once to give permission).
 *   - an "Activity" sheet (one row per student: Section A practice, Learn by chapter, structured
 *     Section B & C questions and past year papers), shown in the Teacher Dashboard.
 *
 * UPDATE (teacher data key, Dec 2026): after pasting this version, run
 * setupTeacherKey once (choose it next to the Run button, press Run). The key it
 * prints in the Execution log is what you type into the Teacher Dashboard once on
 * each teacher device. Then redeploy as below. Run setupTeacherKey again at any time
 * to replace the key (every teacher device then needs the new key).
 *
 * Re-deploying later (after editing this file again): Deploy -> Manage
 * deployments -> pencil icon -> New version -> Deploy. The URL stays the
 * same, so you don't need to update index.html again.
 */

var SHEET_NAME = 'Results';
var TESTS_SHEET = 'Tests';
var RESEARCH_SHEET = 'ResearchTable';
var NOTIFY = true;            // e-mail the teacher each time a student finishes a test
var TEACHER_EMAIL = '';       // leave empty = the owner of this script; or type another address
var MAX_MAILS_PER_SAVE = 5;
var CHUNK = 45000;   // a Google Sheets cell holds at most 50,000 characters

var TEST_HEADERS = ['id', 'timestamp', 'name', 'batch', 'group', 'semester', 'kind', 'test', 'title',
  'score', 'total', 'percentage', 'durationSec', 'elapsedSec', 'easy', 'medium', 'hard', 'byTopic', 'perQuestion'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, 2).setValues([['key', 'value']]);
  }
  return sheet;
}

function getNamedSheet_(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/* ---- key/value store (values longer than one cell are split over several rows: key, key#1, key#2 ...) ---- */

function readValue_(key) {
  var data = getSheet_().getDataRange().getValues();
  var parts = [];
  for (var i = 1; i < data.length; i++) {
    var k = String(data[i][0]);
    if (k === key) parts.push([0, String(data[i][1])]);
    else if (k.indexOf(key + '#') === 0) parts.push([parseInt(k.substring(key.length + 1), 10) || 0, String(data[i][1])]);
  }
  if (!parts.length) return '';
  parts.sort(function (a, b) { return a[0] - b[0]; });
  return parts.map(function (p) { return p[1]; }).join('');
}

function writeValue_(key, value) {
  value = (value === undefined || value === null) ? '' : String(value);
  var sheet = getSheet_();
  var data = sheet.getDataRange().getValues();
  var exactRow = -1, otherRows = [];
  for (var i = 1; i < data.length; i++) {
    var k = String(data[i][0]);
    if (k === key) exactRow = i + 1;
    else if (k.indexOf(key + '#') === 0) otherRows.push(i + 1);
  }
  if (value.length <= CHUNK && !otherRows.length) {
    if (exactRow > 0) sheet.getRange(exactRow, 2).setValue(value);
    else sheet.appendRow([key, value]);
    return;
  }
  // long value (or one that used to be long): delete this key's rows, then write the chunks
  var all = otherRows.slice();
  if (exactRow > 0) all.push(exactRow);
  all.sort(function (a, b) { return b - a; });
  for (var d = 0; d < all.length; d++) sheet.deleteRow(all[d]);
  for (var p = 0, n = 0; p < value.length || n === 0; p += CHUNK, n++) {
    sheet.appendRow([n === 0 ? key : key + '#' + n, value.substring(p, p + CHUNK)]);
  }
}

/* ---- research results: merge instead of overwrite, so two students finishing together never lose a record ---- */

function recId_(r) { return [r.name, r.type, r.semester || 1, r.timestamp].join('|'); }

var lastAdded_ = [];   // records that were new in the most recent merge (used for notifications)

function mergeResults_(incomingJson) {
  var incoming = [], existing = [];
  lastAdded_ = [];
  try { incoming = JSON.parse(incomingJson) || []; } catch (e) { return incomingJson; }
  try { var cur = readValue_('test-results'); existing = cur ? (JSON.parse(cur) || []) : []; } catch (e2) { existing = []; }
  var seen = {}, out = [], oldIds = {};
  existing.forEach(function (r) { oldIds[recId_(r)] = true; });
  existing.concat(incoming).forEach(function (r) {
    var id = recId_(r);
    if (!seen[id]) {
      seen[id] = true; out.push(r);
      if (!oldIds[id]) lastAdded_.push(r);
    }
  });
  return JSON.stringify(out);
}

function refreshResearchTable_(json) {
  try {
    var arr = JSON.parse(json) || [];
    var headers = ['timestamp', 'name', 'batch', 'group', 'semester', 'type', 'score', 'total', 'percentage', 'byTopic'];
    var sheet = getNamedSheet_(RESEARCH_SHEET, headers);
    sheet.clearContents();
    var rows = [headers].concat(arr.map(function (r) {
      return [r.timestamp || '', r.name || '', r.batch || '', r.group || '', r.semester || 1, r.type || '',
        r.score, r.total, r.percentage, JSON.stringify(r.byTopic || {})];
    }));
    sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
    sheet.setFrozenRows(1);
  } catch (err) { /* the readable table is a convenience; never block saving */ }
}

/* ---- e-mail notification to the teacher (never blocks saving) ---- */

function mmss_(sec) {
  sec = Math.round(Number(sec) || 0);
  return Math.floor(sec / 60) + 'm ' + (sec % 60) + 's';
}

function notify_(subject, body) {
  if (!NOTIFY) return;
  try {
    var to = TEACHER_EMAIL || Session.getEffectiveUser().getEmail();
    if (to) MailApp.sendEmail(to, subject, body);
  } catch (err) { /* e-mail is a convenience; ignore failures (quota, permission) */ }
}

function notifyResearch_(recs) {
  recs.slice(0, MAX_MAILS_PER_SAVE).forEach(function (r) {
    var kind = (r.type === 'posttest' ? 'Posttest' : 'Pretest');
    notify_('PhysiQ: ' + r.name + ' finished Sem ' + (r.semester || 1) + ' ' + kind + ' (' + r.percentage + '%)',
      r.name + ' (' + (r.batch || r.group || '') + ') finished the Semester ' + (r.semester || 1) + ' ' + kind + '.\n' +
      'Score: ' + r.score + ' / ' + r.total + ' (' + r.percentage + '%)\n' +
      'Time: ' + (r.timestamp || '') + '\n\nOpen the Teacher Dashboard for the topic breakdown.');
  });
}

function notifyTest_(row) {
  notify_('PhysiQ: ' + row.name + ' finished ' + row.title + ' (' + row.percentage + '%)',
    row.name + ' (' + (row.batch || '') + ') finished ' + row.title + ' (Semester ' + row.semester + ').\n' +
    'Score: ' + row.score + ' / ' + row.total + ' (' + row.percentage + '%)\n' +
    'Time taken: ' + mmss_(row.durationSec) + '\n' +
    'Easy ' + row.easy + ' / Medium ' + row.medium + ' / Hard ' + row.hard + '\n' +
    'Finished: ' + (row.timestamp || ''));
}

// Run this ONCE from the editor (select authorizeMail, press Run) to give permission to send e-mail
// and to check that the notification arrives.
function authorizeMail() {
  var to = TEACHER_EMAIL || Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(to, 'PhysiQ notifications are on', 'You will get an e-mail like this each time a student finishes a test.');
}

/* ---- chapter / semester test attempts: one row each ---- */

function appendTest_(row) {
  var sheet = getNamedSheet_(TESTS_SHEET, TEST_HEADERS);
  var ids = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues() : [];
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(row.id)) return false;   // already stored
  sheet.appendRow(TEST_HEADERS.map(function (h) {
    var v = row[h];
    if (v === undefined || v === null) return '';
    return (typeof v === 'object') ? JSON.stringify(v) : v;
  }));
  return true;
}

function listTests_() {
  var sheet = getNamedSheet_(TESTS_SHEET, TEST_HEADERS);
  if (sheet.getLastRow() < 2) return [];
  var vals = sheet.getRange(2, 1, sheet.getLastRow() - 1, TEST_HEADERS.length).getValues();
  return vals.map(function (r) {
    var o = {};
    TEST_HEADERS.forEach(function (h, i) { o[h] = r[i]; });
    return o;
  });
}

/* ---- student activity (practice, Learn by chapter, structured, past papers): one row per student ---- */

var ACTIVITY_SHEET = 'Activity';
var ACT_HEADERS = ['studentId', 'name', 'batch', 'updatedAt', 'semester', 'sectionA_sessions', 'lastSectionA', 'learnSteps',
  'structuredTried', 'structuredMarks', 'pastPapers', 'pastAvgPct', 'data'];

function saveActivity_(doc) {
  if (!doc || !doc.studentId) return;
  var s = doc.summary || {};
  var data = JSON.stringify(doc);
  if (data.length > CHUNK) { doc.history = (doc.history || []).slice(0, 5); data = JSON.stringify(doc).substring(0, CHUNK); }
  var row = [doc.studentId, doc.name || '', doc.batch || '', doc.updatedAt || new Date().toISOString(), doc.semester || '',
    s.sessions || 0, s.lastA || '', s.learnSteps || 0, s.structuredTried || 0, s.structuredMarks || '', s.pastPapers || 0, s.pastAvgPct, data];
  var sheet = getNamedSheet_(ACTIVITY_SHEET, ACT_HEADERS);
  var n = sheet.getLastRow();
  var ids = n > 1 ? sheet.getRange(2, 1, n - 1, 1).getValues() : [];
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(doc.studentId)) { sheet.getRange(i + 2, 1, 1, row.length).setValues([row]); return; }
  }
  sheet.appendRow(row);
}

function listActivity_() {
  var out = [], seen = {};
  var sheet = getNamedSheet_(ACTIVITY_SHEET, ACT_HEADERS);
  var n = sheet.getLastRow();
  if (n > 1) {
    sheet.getRange(2, ACT_HEADERS.length, n - 1, 1).getValues().forEach(function (r) {
      try { var d = JSON.parse(r[0]); if (d && d.studentId && !seen[d.studentId]) { seen[d.studentId] = true; out.push(d); } } catch (e) {}
    });
  }
  // activity sent before this version of the script was deployed was kept in the Results sheet as act-<studentId>
  var data = getSheet_().getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var k = String(data[i][0]);
    if (k.indexOf('act-') !== 0 || k.indexOf('#') > -1) continue;
    try { var d2 = JSON.parse(readValue_(k)); if (d2 && d2.studentId && !seen[d2.studentId]) { seen[d2.studentId] = true; out.push(d2); } } catch (e2) {}
  }
  return out;
}

/* ---- teacher data key: every read, and every write other than a student's own results, needs it ---- */

function teacherKey_() {
  return PropertiesService.getScriptProperties().getProperty('TEACHER_KEY') || '';
}

function isTeacher_(k) {
  var key = teacherKey_();
  return !!key && !!k && String(k) === key;
}

// Run this ONCE from the editor (select setupTeacherKey, press Run), then copy the key from the Execution log.
function setupTeacherKey() {
  var key = Utilities.getUuid().replace(/-/g, '').substring(0, 20);
  PropertiesService.getScriptProperties().setProperty('TEACHER_KEY', key);
  Logger.log('Teacher data key (type this into the PhysiQ Teacher Dashboard): ' + key);
}

function normName_(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' '); }

// Has this student already sat this pretest/posttest? Answers yes/no only, never the results themselves.
function hasTaken_(name, type, semester) {
  var cur = readValue_('test-results');
  if (!cur) return false;
  var list = [];
  try { list = JSON.parse(cur) || []; } catch (e) { return false; }
  var n = normName_(name), sem = parseInt(semester, 10) || 1;
  return list.some(function (r) {
    return normName_(r.name) === n && r.type === type && (parseInt(r.semester, 10) || 1) === sem;
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'taken') return json_({ ok: true, taken: hasTaken_(p.name, p.type, p.semester) });
  if (!isTeacher_(p.k)) return json_({ ok: false, error: 'unauthorized' });
  if (p.action === 'check-key') return json_({ ok: true });
  if (p.action === 'list-tests') return json_({ ok: true, rows: listTests_() });
  if (p.action === 'list-activity') return json_({ ok: true, rows: listActivity_() });
  var key = p.key || 'test-results';
  return json_({ ok: true, value: readValue_(key) });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var body = JSON.parse(e.postData.contents);
    if (body.action === 'append-test') {
      var added = appendTest_(body.row || {});
      if (added) notifyTest_(body.row || {});
      return json_({ ok: true, added: added });
    }
    if (body.action === 'save-activity') {
      saveActivity_(body.doc);
      return json_({ ok: true });
    }
    var value = body.value;
    if (body.key === 'test-results') {
      value = mergeResults_(value);
      writeValue_(body.key, value);
      refreshResearchTable_(value);
      notifyResearch_(lastAdded_);
    } else {
      // every other key (e.g. the submissions checklist) is teacher-only
      if (!isTeacher_(body.k)) return json_({ ok: false, error: 'unauthorized' });
      writeValue_(body.key, value);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e3) {}
  }
}
