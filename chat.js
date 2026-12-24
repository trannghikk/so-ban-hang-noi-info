/* Chatbot tra loi tu dong - So ban hang noi. Chay hoan toan trong trinh duyet, khong gui du lieu di dau. */
(function () {
  var EMAIL = "datecaress@gmail.com";
  var WORKER_URL = "https://sobanghang-chat.datecaress.workers.dev"; // dan dia chi Cloudflare Worker sau khi trien khai; de trong = chi dung bo cau tra loi san
  var hist = [];
  var FAQ = [
    { q: "App này là gì?", k: "app la gi gioi thieu so ban hang noi lam duoc gi dung de lam gi", a: "Sổ bán hàng nói giúp hộ kinh doanh ghi sổ mua bán bằng giọng nói. Bấm BÁN hoặc MUA, nói một câu như “bán hai ký gạo, bảy mươi nghìn”, app tự tách tên hàng, số lượng, tiền và ghi vào sổ. Có tổng ngày, tháng, tiền lãi, xuất Excel và PDF." },
    { q: "Giá bao nhiêu?", k: "gia bao nhieu tien phi 199 mat tien thue bao ban quyen goi", a: "Dùng thử miễn phí 14 ngày. Sau đó thuê bao 1 năm giá 199.000đ/năm, tự gia hạn và hủy được bất cứ lúc nào trong cửa hàng ứng dụng. Hết hạn vẫn xem, xuất và sao lưu được sổ cũ." },
    { q: "Dùng thử thế nào?", k: "dung thu mien phi 14 ngay trial thu", a: "Tải app về, dùng đầy đủ tính năng trong 14 ngày không mất phí. Hết 14 ngày mới cần đăng ký gói 199.000đ/năm nếu anh/chị muốn dùng tiếp." },
    { q: "Có chạy không cần mạng không?", k: "offline khong mang khong co mang wifi internet 4g", a: "Có. Sổ lưu ngay trong điện thoại nên mất mạng vẫn ghi được. Riêng giọng nói: có mạng (nên nối wifi) thì nghe chính xác hơn nhờ dịch vụ nhận giọng nói của Google, âm thanh khi đó được gửi tới Google; không có mạng app vẫn nghe trong máy nhưng kém chính xác hơn. Không cần tài khoản." },
    { q: "Dữ liệu có an toàn không?", k: "du lieu an toan bao mat rieng tu mat lo luu o dau tai khoan dang ky", a: "Dữ liệu sổ nằm trong điện thoại của anh/chị, không cần tạo tài khoản, không đưa lên máy chủ của chúng tôi. Có sao lưu và khôi phục để khỏi mất khi đổi máy. Xem chính sách quyền riêng tư ngay trên trang này." },
    { q: "Có đúng mẫu sổ của thuế không?", k: "thong tu 152 mau so s1a s2c hkd thue ke toan dung luat xuat excel pdf bao cao", a: "App xuất Excel và PDF theo mẫu sổ S1a-HKD và S2c-HKD của Thông tư 152/2025/TT-BTC. Đây là công cụ ghi sổ hỗ trợ, không thay kế toán; trường hợp đặc biệt anh/chị nên hỏi cơ quan thuế hoặc kế toán." },
    { q: "Máy nào dùng được?", k: "iphone android samsung oppo may nao ios dien thoai may tinh bang ipad windows", a: "Có bản Android (Google Play) và iPhone (App Store). Ngoài ra có bản xem, sửa, in sổ trên máy tính Windows." },
    { q: "Nói sao cho app hiểu?", k: "noi sao cach noi giong noi khong hieu nghe sai nhan dien meo", a: "Bấm BÁN hoặc MUA, bấm NÓI rồi đọc rõ từng chữ, đủ số lượng, đơn vị, giá. Ví dụ: “hai ký cà chua ba mươi nghìn một ký”. Nên nối wifi để nghe đúng hơn. Nghe sai thì sửa ngay trong ô rồi lưu, hoặc sửa sau trong Sổ & báo cáo." },
    { q: "Có chụp hóa đơn được không?", k: "chup hoa don anh camera quet ocr", a: "Được (bản Android). Bấm CHỤP HÓA ĐƠN, app đọc ảnh và chia thành từng dòng hàng, cộng tiền. Anh/chị chỉ cần dò lại từng ô như bảng Excel rồi lưu." },
    { q: "Tính lãi thế nào?", k: "lai loi nhuan gia von tinh lai tong ngay thang", a: "Lãi hàng đã bán = tiền bán trừ giá vốn của đúng số hàng đã bán. App tính tổng bán, tổng mua và lãi theo ngày và theo tháng." },
    { q: "Hủy gói thế nào?", k: "huy goi huy dang ky ngung gia han hoan tien", a: "Hủy trực tiếp trong cửa hàng: Google Play > Thanh toán và gói thuê bao > Gói thuê bao, hoặc iPhone > Cài đặt > Apple ID > Gói đăng ký. Hủy bất cứ lúc nào, không mất dữ liệu sổ." },
    { q: "Đổi điện thoại có mất sổ không?", k: "doi dien thoai mat so sao luu khoi phuc backup chuyen may", a: "Không mất nếu anh/chị sao lưu. Vào app chọn sao lưu, lưu file sang máy mới rồi chọn khôi phục." },
    { q: "Tải ở đâu?", k: "tai o dau link tai download cai dat app store google play", a: "Anh/chị tìm “Sổ bán hàng nói” trên Google Play (Android) hoặc App Store (iPhone). Link chính thức sẽ được đăng trên trang này khi app lên cửa hàng." },
    { q: "Liên hệ hỗ trợ", k: "lien he ho tro gap nguoi nhan vien loi bao loi gop y email", a: "Anh/chị gửi email tới " + EMAIL + " mô tả lỗi hoặc góp ý, chúng tôi sẽ trả lời sớm nhất có thể." }
  ];
  var HELLO = "Chào anh/chị! Em là trợ lý trả lời tự động của Sổ bán hàng nói. Anh/chị chọn câu hỏi bên dưới hoặc gõ câu hỏi nhé. Câu hỏi gõ vào được gửi tới hệ thống trả lời tự động; xin đừng gửi mật khẩu hay số thẻ.";
  var FALLBACK = "Câu này em chưa trả lời chắc được. Anh/chị gửi email tới " + EMAIL + " để được hỗ trợ trực tiếp, hoặc chọn một câu hỏi gợi ý bên dưới.";

  function norm(s) {
    return s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  var STOP = { la: 1, the: 1, nao: 1, co: 1, khong: 1, duoc: 1, va: 1, cho: 1, em: 1, anh: 1, chi: 1, app: 1, ung: 1, dung: 1, o: 1, a: 1, ha: 1, vay: 1, nhe: 1, oi: 1 };
  function answer(text) {
    var words = norm(text).split(" ").filter(function (w) { return w && !STOP[w]; });
    if (!words.length) return null;
    var best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var keys = " " + f.k + " ", qn = " " + norm(f.q) + " ", sc = 0;
      words.forEach(function (w) {
        if (keys.indexOf(" " + w + " ") >= 0) sc += 2;
        else if (w.length > 3 && keys.indexOf(w) >= 0) sc += 1;
        if (qn.indexOf(" " + w + " ") >= 0) sc += 1;
      });
      if (sc > bestScore) { bestScore = sc; best = f; }
    });
    return bestScore >= 2 ? best.a : null;
  }

  var css = "#sbh-fab{position:fixed;right:16px;bottom:16px;z-index:9999;background:#0a7d4b;color:#fff;border:0;border-radius:28px;padding:14px 20px;font:600 16px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer}" +
    "#sbh-box{position:fixed;right:16px;bottom:16px;z-index:9999;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 32px));background:#fffdf7;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;font:16px/1.4 system-ui,sans-serif;color:#222}" +
    "#sbh-box header{background:#0a7d4b;color:#fff;padding:12px 14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}" +
    "#sbh-box header button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}" +
    "#sbh-msgs{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}" +
    ".sbh-m{max-width:85%;padding:9px 12px;border-radius:14px;white-space:pre-wrap}.sbh-b{background:#ece7d8;align-self:flex-start}.sbh-u{background:#0a7d4b;color:#fff;align-self:flex-end}" +
    "#sbh-chips{padding:0 12px 6px;display:flex;flex-wrap:wrap;gap:6px;max-height:120px;overflow:auto}" +
    "#sbh-chips button{border:1px solid #0a7d4b;color:#0a7d4b;background:#fff;border-radius:16px;padding:5px 10px;font-size:14px;cursor:pointer}" +
    "#sbh-form{display:flex;border-top:1px solid #ddd}#sbh-in{flex:1;border:0;padding:12px;font-size:16px;outline:none;background:#fff}" +
    "#sbh-form button{border:0;background:#0a7d4b;color:#fff;padding:0 16px;font-size:16px;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var fab = document.createElement("button"); fab.id = "sbh-fab"; fab.textContent = "💬 Hỏi nhanh";
  var box = document.createElement("div"); box.id = "sbh-box";
  box.innerHTML = '<header><span>Hỏi đáp Sổ bán hàng nói</span><button aria-label="Đóng">×</button></header><div id="sbh-msgs"></div><div id="sbh-chips"></div><form id="sbh-form"><input id="sbh-in" placeholder="Gõ câu hỏi..." autocomplete="off"><button>Gửi</button></form>';
  document.body.appendChild(fab); document.body.appendChild(box);
  var msgs = box.querySelector("#sbh-msgs"), chips = box.querySelector("#sbh-chips"), inp = box.querySelector("#sbh-in");
  function add(t, who) { var d = document.createElement("div"); d.className = "sbh-m " + (who === "u" ? "sbh-u" : "sbh-b"); d.textContent = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; }
  function ask(t) {
    add(t, "u"); hist.push({ role: "user", content: t });
    var a = answer(t);
    if (a || !WORKER_URL) { setTimeout(function () { add(a || FALLBACK, "b"); hist.push({ role: "assistant", content: a || FALLBACK }); }, 250); return; }
    var w = document.createElement("div"); w.className = "sbh-m sbh-b"; w.textContent = "Em đang xem câu hỏi của anh/chị..."; msgs.appendChild(w); msgs.scrollTop = msgs.scrollHeight;
    fetch(WORKER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: hist.slice(-6) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { w.textContent = j.reply || FALLBACK; hist.push({ role: "assistant", content: w.textContent }); })
      .catch(function () { w.textContent = FALLBACK; });
  }
  FAQ.forEach(function (f) { var b = document.createElement("button"); b.type = "button"; b.textContent = f.q; b.onclick = function () { add(f.q, "u"); setTimeout(function () { add(f.a, "b"); }, 200); }; chips.appendChild(b); });
  box.querySelector("form").onsubmit = function (e) { e.preventDefault(); var t = inp.value.trim(); if (t) { inp.value = ""; ask(t); } };
  function open(v) { box.style.display = v ? "flex" : "none"; fab.style.display = v ? "none" : "block"; if (v && !msgs.children.length) add(HELLO, "b"); }
  fab.onclick = function () { open(true); }; box.querySelector("header button").onclick = function () { open(false); };
})();
