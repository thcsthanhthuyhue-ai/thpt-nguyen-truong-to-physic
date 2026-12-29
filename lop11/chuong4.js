/* VẬT LÍ 11 – CHƯƠNG IV. DÒNG ĐIỆN. MẠCH ĐIỆN */
chuong({ lop: 11, so: 4, ten: 'Chương IV. Dòng điện. Mạch điện',
  oChu: { tuKhoa: 'ĐIỆNTRỞ', goiY: 'Đại lượng đặc trưng cho mức độ cản trở dòng điện (2 từ).', hang: [
    ['ĐIỆNNĂNG', 'Năng lượng tiêu thụ đo bằng công tơ (2 từ).'],
    ['BIẾNTHIÊNĐIỆNLƯỢNG', 'Δq trong công thức I = Δq/Δt gọi là độ … (4 từ).'],
    ['ÊLECTRON', 'Hạt tải điện trong kim loại.'],
    ['NGUỒNĐIỆN', 'Thiết bị duy trì hiệu điện thế trong mạch (2 từ).'],
    ['TỎANHIỆT', 'Tác dụng của dòng điện khi chạy qua dây đốt nóng của bếp điện (2 từ).'],
    ['BIẾNTRỞ', 'Dụng cụ thay đổi được điện trở (2 từ).'],
    ['CÔNGSUẤT', 'Đại lượng đo bằng oát (2 từ).']] } }, String.raw`
@22 🔌 Cường độ dòng điện | Định nghĩa, tốc độ trôi của êlectron. | mach-dien
* Dòng điện là dòng các hạt mang điện chuyển động có hướng; chiều quy ước là chiều chuyển động của điện tích dương.
* Cường độ dòng điện: I = Δq/Δt (A); số êlectron: N = It/e.
* Trong dây kim loại: I = nSve, v là tốc độ trôi của êlectron (rất nhỏ, cỡ mm/s).
? B Cường độ dòng điện được xác định bằng
+ I = Δq/Δt.
- I = Δq.Δt.
- I = Δt/Δq.
- I = Δq/Δt².
! Điện lượng qua tiết diện trong một đơn vị thời gian.
? B Hạt tải điện trong kim loại là
+ êlectron tự do.
- ion dương.
- ion âm.
- prôtôn.
! Ion dương dao động quanh nút mạng.
? H Chiều dòng điện trong dây kim loại
+ ngược chiều chuyển động có hướng của êlectron.
- cùng chiều chuyển động có hướng của êlectron.
- vuông góc với dây.
- là chiều chuyển động nhiệt của êlectron.
! Quy ước theo điện tích dương.
? V Trong 2 phút có điện lượng 60 C qua tiết diện dây dẫn. Cường độ dòng điện là
+ 0,5 A.
- 30 A.
- 2 A.
- 120 A.
! 60/120.
? V Dòng điện 1,6 A chạy qua dây. Số êlectron qua tiết diện dây trong 1 s là
+ 10¹⁹.
- 1,6.10¹⁹.
- 10²⁰.
- 6,25.10¹⁸.
! 1,6/1,6.10⁻¹⁹.
? H Với cùng cường độ dòng điện, dây dẫn cùng chất có tiết diện nhỏ hơn thì tốc độ trôi của êlectron
+ lớn hơn.
- nhỏ hơn.
- bằng nhau.
- bằng 0.
! I = nSve.
# Dòng điện không đổi 0,32 A chạy qua dây đồng.
S H Êlectron chuyển động từ cực dương sang cực âm ở mạch ngoài. ! Từ cực âm sang cực dương.
S B Tốc độ trôi của êlectron xấp xỉ tốc độ ánh sáng. ! Rất nhỏ, cỡ mm/s hoặc nhỏ hơn.
Đ V Số êlectron qua tiết diện dây trong 10 s là 2.10¹⁹. ! 3,2/1,6.10⁻¹⁹.
Đ H Điện lượng qua tiết diện dây trong 10 s là 3,2 C. ! 0,32.10.
= V 0,2 | Điện lượng 12 C qua tiết diện dây trong 1 phút. Cường độ dòng điện là bao nhiêu ampe? ! 12/60.
= V 1,5 | Pin 1 500 mAh cung cấp dòng điện không đổi 1 A trong bao nhiêu giờ thì hết? ! 1,5/1.
@23 🧵 Điện trở. Định luật Ohm | Đường đặc trưng vôn – ampe, ghép điện trở. | mach-dien
* Định luật Ohm: I = U/R; đường đặc trưng vôn – ampe của vật dẫn kim loại ở nhiệt độ không đổi là đường thẳng qua gốc.
* Nối tiếp: R = R₁ + R₂; song song: 1/R = 1/R₁ + 1/R₂.
* Điện trở kim loại tăng khi nhiệt độ tăng; điện trở nhiệt NTC giảm khi nhiệt độ tăng.
? B Định luật Ohm cho đoạn mạch chỉ có điện trở R là
+ I = U/R.
- I = U.R.
- I = R/U.
- I = U²/R.
! I tỉ lệ thuận với U.
? H Khi nhiệt độ tăng, điện trở của kim loại
+ tăng.
- giảm.
- không đổi.
- giảm về 0.
! Các ion dao động mạnh hơn, cản trở êlectron nhiều hơn.
? V Đường đặc trưng vôn – ampe của một điện trở cho như hình. Giá trị điện trở là
+ 20 Ω.
- 0,05 Ω.
- 2 Ω.
- 200 Ω.
! R = 10/0,5.
% { k: 'dothi', x: 'U (V)', y: 'I (A)', X: [0, 12, 2], Y: [0, 0.6, 0.1], d: [[0, 0], [12, 0.6]] }
? V Ba điện trở giống nhau 6 Ω mắc song song có điện trở tương đương
+ 2 Ω.
- 18 Ω.
- 6 Ω.
- 3 Ω.
! 6/3.
? V Hai điện trở 4 Ω và 12 Ω mắc song song có điện trở tương đương
+ 3 Ω.
- 16 Ω.
- 8 Ω.
- 4 Ω.
! 48/16.
? H Trên đồ thị I – U của hai điện trở, đường của R₁ dốc hơn đường của R₂ thì
+ R₁ < R₂.
- R₁ > R₂.
- R₁ = R₂.
- không so sánh được.
! Độ dốc bằng 1/R.
# Mạch gồm R₁ = 10 Ω nối tiếp R₂ = 20 Ω, mắc vào hiệu điện thế 12 V.
Đ H Điện trở tương đương là 30 Ω. ! 10 + 20.
S V Hiệu điện thế hai đầu R₁ là 8 V. ! 0,4.10 = 4 V.
Đ V Cường độ dòng điện trong mạch là 0,4 A. ! 12/30.
S H Cường độ dòng điện qua R₁ lớn hơn qua R₂. ! Nối tiếp nên bằng nhau.
= V 48 | Đặt hiệu điện thế 12 V vào điện trở thì dòng điện là 0,25 A. Điện trở là bao nhiêu ôm? ! 12/0,25.
= V 8 | Mạch gồm R₁ = 6 Ω nối tiếp với đoạn mạch gồm hai điện trở 4 Ω mắc song song. Điện trở tương đương là bao nhiêu ôm? ! 6 + 2.
@24 🔋 Nguồn điện | Suất điện động, điện trở trong, định luật Ohm toàn mạch. | mach-dien
* Suất điện động: ℰ = A/q (V), đặc trưng cho khả năng thực hiện công của nguồn.
* Định luật Ohm toàn mạch: I = ℰ/(R + r).
* Hiệu điện thế mạch ngoài: U = ℰ − Ir; mạch hở thì U = ℰ; đoản mạch thì I = ℰ/r.
? B Suất điện động của nguồn điện đặc trưng cho
+ khả năng thực hiện công của nguồn điện.
- khả năng tích điện của nguồn.
- khả năng cản trở dòng điện của nguồn.
- khối lượng của nguồn.
! ℰ = A/q.
? B Cường độ dòng điện trong mạch kín gồm nguồn (ℰ, r) và điện trở R là
+ $I = \frac{ℰ}{R + r}$.
- $I = \frac{ℰ}{R - r}$.
- $I = ℰ(R + r)$.
- $I = \frac{R + r}{ℰ}$.
! Định luật Ohm toàn mạch.
? V Nguồn 6 V, điện trở trong 1 Ω mắc với R = 5 Ω như hình. Cường độ dòng điện là
+ 1 A.
- 1,2 A.
- 6 A.
- 1,5 A.
! 6/(5 + 1).
% { k: 'mach', nguon: '6 V; 1 Ω', r: ['R = 5 Ω'] }
? H Khi tăng điện trở mạch ngoài thì hiệu điện thế giữa hai cực nguồn (r ≠ 0)
+ tăng.
- giảm.
- không đổi.
- bằng 0.
! I giảm nên U = ℰ − Ir tăng.
? H Hiện tượng đoản mạch xảy ra khi
+ nối hai cực nguồn bằng dây có điện trở rất nhỏ.
- mạch ngoài hở.
- dùng dây dẫn quá dài.
- mắc thêm nhiều điện trở nối tiếp.
! Dòng điện rất lớn có thể gây cháy.
? V Công của nguồn điện là 18 J khi dịch chuyển điện lượng 2 C. Suất điện động là
+ 9 V.
- 36 V.
- 16 V.
- 0,11 V.
! 18/2.
# Nguồn ℰ = 12 V, r = 2 Ω mắc với R₁ = 4 Ω nối tiếp R₂ = 6 Ω.
Đ H Cường độ dòng điện là 1 A. ! 12/12.
S V Hiệu điện thế hai đầu R₂ là 4 V. ! 1.6 = 6 V.
S H Khi đoản mạch, dòng điện là 12 A. ! 12/2 = 6 A.
Đ V Hiệu điện thế giữa hai cực nguồn là 10 V. ! 12 − 1.2.
% { k: 'mach', nguon: '12 V; 2 Ω', r: ['R₁ = 4 Ω', 'R₂ = 6 Ω'] }
= V 0,5 | Pin có suất điện động 1,5 V, điện trở trong 0,5 Ω mắc với bóng đèn 2,5 Ω. Cường độ dòng điện là bao nhiêu ampe? ! 1,5/3.
= V 1 | Nguồn 9 V khi phát dòng 2 A thì hiệu điện thế hai cực là 7 V. Điện trở trong là bao nhiêu ôm? ! (9 − 7)/2.
@25 💡 Năng lượng và công suất điện | Điện năng tiêu thụ, toả nhiệt, hiệu suất. | mach-dien
* Điện năng tiêu thụ: A = UIt; công suất: P = UI.
* Đoạn mạch thuần điện trở: Q = RI²t, P = RI² = U²/R.
* Nguồn điện: A(ng) = ℰIt, P(ng) = ℰI; hiệu suất H = U/ℰ = R/(R + r).
* 1 kWh = 3,6.10⁶ J.
? B Công suất tiêu thụ điện của một đoạn mạch là
+ P = UI.
- P = U/I.
- P = UIt.
- P = I/U.
! Đơn vị W.
? B 1 kWh bằng
+ 3,6.10⁶ J.
- 3 600 J.
- 1 000 J.
- 3,6.10³ J.
! 1 000 W.3 600 s.
? H Trên cùng một điện trở, tăng cường độ dòng điện gấp 2 thì công suất toả nhiệt
+ tăng 4 lần.
- tăng 2 lần.
- không đổi.
- giảm 2 lần.
! P = RI².
? V Bóng đèn 220 V – 44 W hoạt động bình thường có cường độ dòng điện
+ 0,2 A.
- 5 A.
- 0,5 A.
- 2 A.
! 44/220.
? V Ấm điện 1 500 W dùng 20 phút tiêu thụ điện năng
+ 0,5 kWh.
- 30 kWh.
- 0,75 kWh.
- 5 kWh.
! 1,5.(1/3).
? V Bếp điện có điện trở 40 Ω, dòng điện 5 A. Nhiệt lượng toả ra trong 1 s là
+ 1 000 J.
- 200 J.
- 8 000 J.
- 125 J.
! 40.25.
# Một bóng đèn ghi 12 V – 6 W được mắc vào nguồn ℰ = 13 V, r = 2 Ω.
Đ V Đèn sáng bình thường. ! I(đm) = 6/12 = 0,5 A.
Đ V Cường độ dòng điện trong mạch là 0,5 A. ! 13/26.
S V Hiệu suất của nguồn là 100%. ! 12/13 ≈ 92%.
Đ H Điện trở của đèn khi sáng bình thường là 24 Ω. ! 144/6.
= V 45 | Quạt điện 50 W dùng 10 giờ mỗi ngày. Trong 30 ngày, tiền điện là bao nhiêu nghìn đồng nếu giá 3 000 đồng/kWh? ! 0,05.10.30 = 15 kWh; 45 nghìn đồng.
= V 80 | Nguồn có r = 1 Ω cung cấp cho điện trở R = 4 Ω. Hiệu suất của nguồn là bao nhiêu phần trăm? ! 4/5.
@26 🧪 Thực hành: Đo suất điện động và điện trở trong của pin điện hoá | Đồ thị U – I. | mach-dien
* Thay đổi biến trở, đo các cặp (I, U); vẽ đồ thị U theo I là đường thẳng U = ℰ − Ir.
* Đồ thị cắt trục U tại ℰ; độ lớn hệ số góc bằng r.
? B Trong thí nghiệm đo suất điện động của pin, ampe kế được mắc
+ nối tiếp với mạch.
- song song với pin.
- song song với biến trở.
- song song với vôn kế.
! Vôn kế mắc song song giữa hai cực pin.
? H Đồ thị U theo I của pin là đường thẳng
+ dốc xuống, cắt trục U tại ℰ.
- đi qua gốc toạ độ.
- song song trục U.
- dốc lên từ gốc.
! U = ℰ − Ir.
? V Đồ thị U – I của một pin cho như hình. Suất điện động và điện trở trong là
+ 1,5 V và 1 Ω.
- 1,5 V và 0,5 Ω.
- 1 V và 1,5 Ω.
- 0,5 V và 1 Ω.
! Cắt trục U tại 1,5 V; độ dốc (1,5 − 1,0)/0,5 = 1 Ω.
% { k: 'dothi', x: 'I (A)', y: 'U (V)', X: [0, 0.6, 0.1], Y: [0, 1.6, 0.2], d: [[0, 1.5], [0.5, 1]] }
? H Mắc thêm điện trở bảo vệ R₀ nối tiếp để
+ tránh dòng điện quá lớn khi biến trở về 0.
- tăng suất điện động của pin.
- giảm điện trở trong của pin.
- làm vôn kế chỉ số 0.
! Tránh đoản mạch pin.
? H Khi mạch hở, vôn kế có điện trở rất lớn mắc vào hai cực pin chỉ giá trị gần bằng
+ suất điện động của pin.
- 0.
- một nửa suất điện động.
- điện trở trong của pin.
! I ≈ 0 nên U ≈ ℰ.
# Kết quả đo một pin: khi I = 0,1 A thì U = 1,45 V; khi I = 0,4 A thì U = 1,30 V.
S H Điện trở mạch ngoài tăng thì U giảm. ! U tăng.
Đ V Suất điện động của pin là 1,5 V. ! 1,45 + 0,1.0,5.
S V Khi I = 0,6 A thì U = 1,25 V. ! 1,5 − 0,3 = 1,20 V.
Đ V Điện trở trong của pin là 0,5 Ω. ! 0,15/0,3.
= V 0,8 | Khi I = 0,2 A thì U = 1,44 V; khi I = 0,7 A thì U = 1,04 V. Điện trở trong của pin là bao nhiêu ôm? ! 0,40/0,5.
= V 1,6 | Pin có r = 0,8 Ω. Khi I = 0,5 A thì U = 1,2 V. Suất điện động là bao nhiêu vôn? ! 1,2 + 0,4.
`);
