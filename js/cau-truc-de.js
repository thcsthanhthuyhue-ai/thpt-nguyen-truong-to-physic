/* =====================================================================
   CẤU TRÚC ĐỀ VÀ CÁCH CHẤM – môn Vật lí THPT (định dạng thi tốt nghiệp THPT từ năm 2025)
   Mọi nơi trong phần mềm (làm bài trực tuyến, thẻ tương tác, phiếu tô, trộn đề) đều lấy số câu và điểm từ đây.
     Phần I   : 18 câu nhiều lựa chọn, mỗi câu 0,25 điểm            → 4,5 điểm
     Phần II  : 4 câu đúng/sai, đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 → 4,0 điểm
     Phần III : 6 câu trả lời ngắn, mỗi câu 0,25 điểm               → 1,5 điểm
   ===================================================================== */
const CTDE = {
  so: { mc: 18, tf: 4, sa: 6 },
  mc: 0.25,
  tf: [0, 0.1, 0.25, 0.5, 1], // điểm khi đúng 0, 1, 2, 3, 4 ý
  sa: 0.25,
  phut: 50
};
CTDE.need = [CTDE.so.mc, CTDE.so.tf, CTDE.so.sa];
CTDE.tong = CTDE.so.mc * CTDE.mc + CTDE.so.tf * CTDE.tf[4] + CTDE.so.sa * CTDE.sa; // 10
