/* =====================================================================
   ĐỀ CỦA TRƯỜNG ĐẶT SẴN TRONG KHO GITHUB
   Mỗi đề: một dòng khai báo ở đây + một file nội dung de/<mã đề>.txt (đã mã hoá, không ghi lời giải). Đề hiện cùng danh sách với đề giáo viên đăng.
   Link vào thẳng: …/#go=test:EX_<mã đề> (kiểm tra). chiKT: true = chỉ làm kiểm tra, không cho luyện tập (luyện tập có nút xem đáp án).
   Tạm đóng đề: đổi open thành false. Mã đề chỉ dùng chữ cái và chữ số.
   ===================================================================== */
const DE_KHO = [
  { _id: 'gk2vl12de4', title: 'Kiểm tra giữa học kì II – Vật lí 12 (Đề 4)', school: 's_thpt_nguyen_truong_to', grade: '12', classes: '', subject: 'Vật lí', date: '2027-01-01', teacher: 'Nguyễn Thị Ánh Hà', minutes: 50, need: [18, 4, 6], nq: 28, en: { mode: 'none', value: 1 }, show: false, chiKT: true, open: true },
  { _id: 'hk1vl12de3', title: 'Kiểm tra cuối học kì I – Vật lí 12 (Đề 3)', school: 's_thpt_nguyen_truong_to', grade: '12', classes: '', subject: 'Vật lí', date: '2027-01-01', teacher: 'Nguyễn Thị Ánh Hà', minutes: 50, need: [18, 4, 6], nq: 28, en: { mode: 'none', value: 1 }, show: false, chiKT: true, open: true },
  { _id: 'hk1vl12de2', title: 'Kiểm tra cuối học kì I – Vật lí 12 (Đề 2)', school: 's_thpt_nguyen_truong_to', grade: '12', classes: '', subject: 'Vật lí', date: '2026-12-29', teacher: 'Nguyễn Thị Ánh Hà', minutes: 50, need: [18, 4, 6], nq: 28, en: { mode: 'none', value: 1 }, show: false, chiKT: true, open: true }
];
(() => {
  const tim = id => DE_KHO.find(e => e._id === id), goc = { exams: CITY.exams, examBank: CITY.examBank, get: CITY.get, patch: CITY.patch, del: CITY.del };
  const chan = p => { const m = String(p).match(/^(?:exams|exambank)\/(.+)$/); if (m && tim(m[1])) throw new Error('Đề này nằm trong kho GitHub: sửa ở file js/de-kho.js và thư mục de.'); };
  CITY.exams = async function (sid) { const a = await goc.exams.call(CITY, sid); return a.concat(DE_KHO.filter(e => !sid || e.school === sid)).sort((x, y) => String(y.date).localeCompare(String(x.date))); };
  CITY.examBank = async function (id) {
    if (!tim(id)) return goc.examBank.call(CITY, id);
    const r = await fetch(`de/${id}.txt`, { cache: 'no-cache' }); if (!r.ok) throw new Error('Không tải được đề, em kiểm tra mạng rồi thử lại.');
    const b = Uint8Array.from(atob((await r.text()).trim()), c => c.charCodeAt(0)); return JSON.parse(new TextDecoder().decode(b.map((c, i) => c ^ id.charCodeAt(i % id.length) ^ (i * 7 & 255))));
  };
  CITY.get = async function (p, ...x) { const m = String(p).match(/^exams\/(.+)$/), e = m && tim(m[1]); return e ? Object.assign({}, e) : goc.get.call(CITY, p, ...x); };
  CITY.patch = async function (p, ...x) { chan(p); return goc.patch.call(CITY, p, ...x); };
  CITY.del = async function (p, ...x) { chan(p); return goc.del.call(CITY, p, ...x); };
})();
