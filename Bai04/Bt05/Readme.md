# Bt05 – Quản lý thư viện MVC
Sinh viên: Đoàn Mai Nhật Anh

## 1. Thực hiện trên localhost
Yêu cầu Node.js 18+.
```bash
npm install
npm start
```
Mở http://localhost:3000. Models lưu 12 sách trong bộ nhớ (dữ liệu thay đổi sẽ mất khi khởi động lại); Controllers xử lý nghiệp vụ và kiểm tra dữ liệu; Routes định tuyến; Views dùng Pug; middleware ghi nhật ký và xử lý lỗi.

Kiểm thử: danh sách `/books`, chi tiết `/books/1`, thêm `/books/add`, sửa `/books/1/edit`, xóa bằng nút Xóa (POST), tìm kiếm `/books?search=Nam`, lỗi `/books/999`. Thử nhập năm âm để kiểm tra HTTP 400. Quan sát Terminal.

Ảnh cần chụp và lưu trong images: 01.png cài đặt; 02.png danh sách; 03.png chi tiết; 04.png thêm; 05.png sửa; 06.png xóa; 07.png tìm kiếm; 08.png lỗi và log.

## 2. Triển khai trên free host
Đưa thư mục Bt05 vào NodeJS/Bai04 trên GitHub, không đưa node_modules. Trên Render tạo Web Service từ repo NodeJS, branch main, Root Directory `Bai04/Bt05`, Build Command `npm install`, Start Command `npm start`, chọn Free nếu có. Deploy và mở URL được cấp.

Link ứng dụng: **[điền URL thật sau triển khai]**.

Ảnh 09.png: deploy thành công; 10.png: website trên hosting.

### Kiểm thử với bạn học và cải tiến
Gửi URL cho ít nhất 3 bạn học, nhờ thử thêm, sửa, tìm và xóa sách. Điền phản hồi thật dưới đây, không dùng phản hồi giả.

| Người kiểm thử | Chức năng thử | Phản hồi thực tế | Cải tiến đã thực hiện |
|---|---|---|---|
| Bạn 1 | | | |
| Bạn 2 | | | |
| Bạn 3 | | | |

Sau khi nhận phản hồi, sửa mã nguồn, commit lên GitHub và kiểm tra lại bản deploy. Ghi rõ thay đổi và lưu ảnh 11.png minh chứng cải tiến.
