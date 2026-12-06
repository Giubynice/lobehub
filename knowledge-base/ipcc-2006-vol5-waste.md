# Phân loại chất thải & Cơ sở tính phát thải khí nhà kính theo IPCC 2006
**Căn cứ:** 2006 IPCC Guidelines for National Greenhouse Gas Inventories — Volume 5: Waste (Chương 1 – Chương 6).

---

## I. Phân loại 9 thành phần Chất thải rắn sinh hoạt (MSW) theo đặc tính Carbon (Chương 2, Bảng 2.3)

IPCC phân chia rác sinh hoạt dựa trên **Hàm lượng Carbon hữu cơ dễ phân hủy (DOC)** (gây phát thải khí CH4 khi chôn lấp kỵ khí) và **Tỷ lệ Carbon hóa thạch (FCF)** (gây phát thải CO2 hóa thạch khi đốt):

1. **Chất thải thực phẩm (Food waste):**
   - *Đặc tính:* DOC mặc định = **15%** (tính theo khối lượng ướt); Carbon hóa thạch = **0%**.
   - *Tác động khí hậu:* Phân hủy nhanh trong bãi chôn lấp thiếu khí tạo ra khí Metan (CH4) — khí nhà kính có tiềm năng làm nóng toàn cầu cao gấp ~28 lần CO2. Nếu đem ủ phân hữu cơ (compost) hiếu khí sẽ giảm mạnh phát thải CH4.
2. **Chất thải vườn, công viên, lá cây (Garden and park waste):**
   - *Đặc tính:* DOC mặc định = **20%**; Carbon hóa thạch = **0%**.
   - *Tác động khí hậu:* Tương tự rác thực phẩm, nên ủ mùn hữu cơ thay vì chôn lấp chung hoặc đốt lộ thiên.
3. **Giấy và bìa carton (Paper and cardboard):**
   - *Đặc tính:* DOC mặc định = **40%** (rất cao); Carbon hóa thạch = **1%**.
   - *Tác động khí hậu:* Chôn lấp giấy sinh nhiều CH4; tái chế giấy giúp giữ lại lượng carbon lưu trữ và giảm chặt phá rừng.
4. **Gỗ (Wood):**
   - *Đặc tính:* DOC mặc định = **43%** (phân hủy chậm); Carbon hóa thạch = **0%**.
5. **Vải, hàng dệt may (Textiles):**
   - *Đặc tính:* DOC mặc định = **24%**; Carbon hóa thạch = **20%** (do chứa sợi tổng hợp polyester, nylon).
6. **Tã lót dùng một lần (Disposable nappies):**
   - *Đặc tính:* DOC mặc định = **24%**; Carbon hóa thạch = **10%**.
7. **Cao su và da (Rubber and leather):**
   - *Đặc tính:* DOC mặc định = **39%**; Carbon hóa thạch = **20%**.
8. **Nhựa (Plastics):**
   - *Đặc tính:* DOC = **0%** (không phân hủy sinh học trong bãi chôn lấp), nhưng Tổng Carbon chiếm **75%** và **100% là Carbon hóa thạch**.
   - *Tác động khí hậu:* Tồn tại hàng trăm năm dưới dạng vi nhựa nếu chôn lấp; nếu **đốt lộ thiên hoặc thiêu đốt** sẽ giải phóng trực tiếp lượng lớn khí CO2 hóa thạch và khí độc.
9. **Kim loại, thủy tinh và chất thải trơ khác (Metal, Glass, Inert waste):**
   - *Đặc tính:* DOC = **0%**, Carbon hóa thạch = **0%** (không tự sinh khí nhà kính tại bãi chôn lấp, nhưng tái chế giúp tiết kiệm lớn năng lượng sản xuất nguyên sinh).

---

## II. Phân loại 4 nhóm nguồn phát thải theo phương thức xử lý (Chương 3 – Chương 6)

1. **Chôn lấp chất thải rắn (Solid Waste Disposal — Chương 3):** Nguồn phát thải CH4 lớn nhất trong ngành chất thải do vi sinh vật phân hủy kỵ khí nhóm chất hữu cơ (thực phẩm, giấy, gỗ).
2. **Xử lý sinh học chất thải rắn (Biological Treatment — Chương 4):** Ủ phân compost và phân hủy kỵ khí; phát thải một lượng nhỏ CH4 và N2O được kiểm soát, giúp cắt giảm đáng kể khí thải so với chôn lấp.
3. **Thiêu đốt và đốt lộ thiên chất thải (Incineration and Open Burning — Chương 5):** Đốt rác tự phát (đốt túi nilon, rác nhựa, cao su tại hộ gia đình) phát thải trực tiếp CO2 hóa thạch, CH4, N2O và bụi mịn độc hại.
4. **Xử lý và xả thải nước thải (Wastewater Treatment and Discharge — Chương 6):** Nước thải sinh hoạt giàu chất hữu cơ (đo bằng chỉ số BOD/COD) nếu ứ đọng kỵ khí sẽ phát sinh khí CH4 và N2O.

---

## III. Quy tắc kết hợp dữ liệu cho EcoLens AI
- Khi người dùng hỏi **"Món rác này bỏ vào thùng nào?"**: Tra cứu **Luật BVMT 2020 & Công văn 9368/BTNMT-KSONMT**.
- Khi người dùng hỏi **"Tại sao không nên chôn chung rác thực phẩm / đốt túi nilon ở nhà?"** hoặc yêu cầu **tính dấu chân carbon (SVG)**: Dùng số liệu **IPCC 2006 Tập 5** để giải thích bản chất phát thải CH4 (từ rác hữu cơ) và CO2 hóa thạch (từ nhựa/đốt rác lộ thiên).