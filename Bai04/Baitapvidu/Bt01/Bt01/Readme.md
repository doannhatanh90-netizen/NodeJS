# Bài 4 – Bt01: Website cá nhân với Express
Sinh viên: Đoàn Mai Nhật Anh

## 1. Thực hiện trên localhost
Yêu cầu: Node.js 18 trở lên, npm, VS Code.

Lệnh khởi tạo dự án từ đầu (đã chuẩn bị package.json trong bài nộp):
```bash
npm init -y
npm install express
```
Khi tải mã nguồn có sẵn, mở thư mục Bt01 trong VS Code và chạy:
```bash
npm install
npm start
```
Truy cập http://localhost:3000. Các route `/`, `/about`, `/skills`, `/hobbies`, `/contact` trả HTTP 200. Truy cập `/abc` để kiểm tra HTTP 404. Có thể kiểm tra bằng `curl.exe -i http://localhost:3000/abc` trong terminal khác.

| Ảnh cần chụp | Nội dung |
|---|---|
| 01.png | Terminal cài thư viện và chạy npm start |
| 02.png | Trang chủ |
| 03.png | /about |
| 04.png | /skills |
| 05.png | /hobbies |
| 06.png | /contact |
| 07.png | /abc và mã HTTP 404 (DevTools Network hoặc curl) |

Sau khi chụp, lưu ảnh vào images theo tên trên.

![Ảnh 01](images/01.png)

![Ảnh 02](images/02.png)

![Ảnh 03](images/03.png)

![Ảnh 04](images/04.png)

![Ảnh 05](images/05.png)

![Ảnh 06](images/06.png)

![Ảnh 07](images/07.png)

## 2. Khảo sát hosting và triển khai
| Dịch vụ | Khả năng triển khai | Hạn chế |
|---|---|---|
| [Render](https://render.com/docs/free) | Web Service chạy Express, gói Free | Có thể ngủ khi không có truy cập |
| [Koyeb](https://www.koyeb.com/pricing) | Node.js web service, free instance nếu đủ điều kiện | Giới hạn tài nguyên và khu vực |
| [Northflank](https://northflank.com/pricing) | Sandbox hỗ trợ ứng dụng Node.js | Giới hạn tài nguyên, điều kiện tài khoản |

Các gói miễn phí có thể thay đổi; kiểm tra trang giá chính thức trước khi đăng ký. Chọn Render.

1. Đăng mã nguồn vào GitHub theo đường dẫn `NodeJS/Bai04/Bt01` (không đăng node_modules).
2. Đăng nhập Render, chọn New → Web Service, kết nối repo NodeJS.
3. Chọn branch chứa bài, Root Directory: `Bai04/Bt01`.
4. Runtime: Node; Build Command: `npm install`; Start Command: `npm start`; Instance Type: Free nếu khả dụng.
5. Chọn Deploy Web Service, đợi trạng thái Live, mở URL được cấp.
6. Chụp ảnh 08.png (Render Live) và 09.png (website trên URL Render), lưu vào images.

**Link triển khai thực tế:** [Cần điền URL Render sau khi triển khai thành công]

![Render Live](images/08.png)

![Website trên Render](images/09.png)

## Lưu ý trước khi nộp
Ảnh và URL chưa có vì phải lấy từ máy và tài khoản của sinh viên. Nội dung kỹ năng, sở thích và liên hệ là mẫu, cần kiểm tra và cập nhật cho đúng bản thân.
