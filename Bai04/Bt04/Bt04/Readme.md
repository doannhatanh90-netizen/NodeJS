# Bài 4 – Bt04: Tính điểm học tập với Express và Pug
Sinh viên: Đoàn Mai Nhật Anh

## 1. Thực hiện trên máy cá nhân (localhost)
Node.js 18 trở lên. Các lệnh khởi tạo dự án từ đầu: `npm init -y`, `npm install express pug`. Với mã nguồn có sẵn, mở thư mục chứa package.json rồi chạy:

```bash
npm install
npm start
```

Mở http://localhost:3000. GET / hiển thị biểu mẫu; POST /calculate xử lý dữ liệu. ĐTB = TX × 0,2 + GK × 0,3 + CK × 0,5. Điểm được làm tròn 2 chữ số trước khi xếp loại. Quy ước tự chọn do đề chưa nêu: xuất sắc ≥9, giỏi ≥8, khá ≥6,5, trung bình ≥5, yếu dưới 5. Middleware trả HTTP 400 khi dữ liệu sai, 404 khi đường dẫn không tồn tại và 500 khi lỗi máy chủ.

Thử họ tên Đoàn Mai Nhật Anh, điểm 8, 7, 9: kết quả 8,20 – Giỏi. Thử lỗi phía máy chủ trong PowerShell (mở terminal thứ hai):

```powershell
curl.exe -i -X POST -d "name=Test&regular=11&midterm=7&final=9" http://localhost:3000/calculate
```

Ảnh minh chứng (chụp thật và lưu đúng tên trước khi nộp):

- `images/01.png`: cài thư viện và chạy server.
- `images/02.png`: biểu mẫu.
- `images/03.png`: kết quả 8,20 – Giỏi.
- `images/04.png`: lỗi HTTP 400 trong terminal.

## 2. Triển khai trên free host và cập nhật ứng dụng
Đưa mã nguồn vào NodeJS/Bai04/Bt04 trên GitHub (không tải node_modules). Trên Render tạo Web Service, kết nối repo NodeJS, chọn nhánh chứa bài, Root Directory `Bai04/Bt04`, Build Command `npm install`, Start Command `npm start`, chọn gói Free nếu có. Deploy và mở URL được cấp.

Link ứng dụng: [điền URL Render thực tế sau khi triển khai].

Cập nhật bắt buộc: trên GitHub sửa dòng footer trong `Bai04/Bt04/views/index.pug` từ `Phiên bản 1.0` thành `Phiên bản 1.1`, commit thay đổi. Nếu Auto-Deploy bật, đợi Render triển khai commit mới; nếu không, chọn Manual Deploy → Deploy latest commit. Mở lại URL, xác nhận footer 1.1 và thử tính điểm lần nữa.

- `images/05.png`: Render deploy lần đầu thành công.
- `images/06.png`: website trên URL Render trước cập nhật.
- `images/07.png`: commit cập nhật trên GitHub.
- `images/08.png`: Render deploy commit mới thành công.
- `images/09.png`: website trên Render hiển thị phiên bản 1.1.

Chưa có ảnh và URL thực tế: sinh viên bổ sung sau khi thực hiện. Có thể chèn ảnh bằng cú pháp Markdown `![Mô tả](images/01.png)` tương ứng từng ảnh.
