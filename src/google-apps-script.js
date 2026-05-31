/**
 * ════════════════════════════════════════════════════════════════════════════
 *  GOOGLE APPS SCRIPT  —  David Nguyen Contact Form  →  Google Sheet
 * ════════════════════════════════════════════════════════════════════════════
 *
 *  Sheet columns (HÀNG 1, viết đúng như sau):
 *     A: TIME OF EVENT  | B: FULL NAME | C: COUNTRY
 *     D: EMAIL          | E: PHONE NUMBER | F: MESSAGE
 *
 *  ─── CÁCH CÀI ĐẶT (làm lại từ đầu) ──────────────────────────────────────────
 *  1. Mở Google Sheet của bạn (cùng tài khoản Google).
 *  2. Trên thanh menu: Extensions → Apps Script.
 *  3. Xóa hết code mẫu, DÁN TOÀN BỘ file này vào.
 *  4. Bấm biểu tượng đĩa mềm (Save).
 *  5. Bấm "Deploy" (góc phải) → "New deployment".
 *  6. Bấm bánh răng ⚙ bên cạnh "Select type" → chọn "Web app".
 *  7. Cấu hình:
 *        Description : David Contact
 *        Execute as  : Me  (email của bạn)
 *        Who has access : Anyone        ← QUAN TRỌNG: phải là "Anyone"
 *  8. Bấm "Deploy".
 *  9. Lần đầu sẽ hỏi quyền → "Authorize access" → chọn tài khoản →
 *        "Advanced" → "Go to <project> (unsafe)" → "Allow".
 * 10. Copy "Web app URL" (kết thúc bằng /exec).
 * 11. Dán URL đó vào file  david-nguyen-site/.env.local :
 *        VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
 * 12. Restart dev server (Ctrl+C rồi npm run dev).
 *
 *  ─── KIỂM TRA NHANH (không cần website) ─────────────────────────────────────
 *  Mở URL /exec này trên trình duyệt rồi thêm vào cuối:
 *     ?test=1
 *  Ví dụ:  https://script.google.com/macros/s/XXXX/exec?test=1
 *  → Nó sẽ ghi 1 dòng test vào sheet. Nếu thấy dòng test xuất hiện
 *    nghĩa là kết nối Sheet OK.
 * ════════════════════════════════════════════════════════════════════════════
 */

// Vì script gắn trực tiếp vào Sheet (Extensions → Apps Script),
// ta dùng getActiveSpreadsheet() — không cần ID, không lo sai ID.
function getSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

function appendRow_(p) {
  var sheet = getSheet_();
  var row = sheet.getLastRow() + 1;

  // Ghi 5 cột (trừ PHONE NUMBER) trước, để cột E tạm trống.
  sheet.getRange(row, 1, 1, 6).setValues([[
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }), // A: TIME OF EVENT
    p.fullName || '',   // B: FULL NAME
    p.country  || '',   // C: COUNTRY
    p.email    || '',   // D: EMAIL
    '',                 // E: PHONE NUMBER (ghi sau)
    p.message  || '',   // F: MESSAGE
  ]]);

  // PHONE NUMBER bắt đầu bằng "+" → Sheets tưởng là công thức ("Formula parse
  // error"). Ép ô E thành VĂN BẢN THUẦN ('@') rồi MỚI gán giá trị, đảm bảo
  // dấu "+84..." được lưu nguyên dạng text.
  var phoneCell = sheet.getRange(row, 5);
  phoneCell.setNumberFormat('@');
  phoneCell.setValue(p.phoneNumber || '');
}

function doPost(e) {
  try {
    var p = (e && e.parameter) ? e.parameter : {};

    // Dự phòng: nếu gửi dạng JSON thì cũng đọc được.
    if ((!p.email && !p.fullName) && e && e.postData && e.postData.contents) {
      try { p = JSON.parse(e.postData.contents); } catch (ignore) {}
    }

    appendRow_(p);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Mở URL ...?test=1 để ghi 1 dòng test kiểm tra kết nối.
  if (e && e.parameter && e.parameter.test) {
    appendRow_({
      fullName: 'TEST NAME',
      country: 'Vietnam',
      email: 'test@example.com',
      phoneNumber: '+84 900000000',
      message: 'This is a test row from doGet.',
    });
    return ContentService.createTextOutput('TEST ROW WRITTEN ✓ — check your sheet.');
  }
  return ContentService.createTextOutput('David Nguyen Contact — OK');
}
