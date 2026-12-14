# Bài 4 – Bt03: Express Middleware
Sinh viên: Đoàn Mai Nhật Anh

## 1. Thực hiện trên localhost
Yêu cầu Node.js 18 trở lên. Dự án đã có package.json. Lệnh khởi tạo tương đương: `npm init -y`, `npm install express`. Khi sử dụng mã nguồn này, mở Terminal tại thư mục chứa package.json và chạy:

```bash
npm install
npm start
```

Truy cập http://localhost:3000. Middleware ghi thời gian UTC, phương thức, đường dẫn và trạng thái phản hồi trong Terminal; đếm mọi yêu cầu HTTP, kể cả CSS. Bộ đếm lưu trong RAM và đặt lại khi khởi động lại. Mã 123456 chỉ dùng minh họa, không phải cơ chế bảo mật thực tế.

| URL | HTTP dự kiến |
|---|---|
| / | 200 |
| /news | 200 |
| /admin | 403 |
| /admin?code=123456 | 200 |
| /stats | 200 |
| /abc | 404 |

Kiểm tra mã HTTP trong Terminal thứ hai bằng `curl.exe -i http://localhost:3000/admin` hoặc thay đường dẫn tương ứng.

Ảnh minh chứng cần tự chụp và lưu đúng tên:


### Cài đặt và chạy
![Cài đặt và chạy](images/01.png)

### Trang chủ
![Trang chủ](images/02.png)

### Tin tức
![Tin tức](images/03.png)

### Quản trị bị từ chối 403
![Quản trị bị từ chối 403](images/04.png)

### Quản trị thành công 200
![Quản trị thành công 200](images/05.png)

### Thống kê
![Thống kê](images/06.png)

### Lỗi 404
![Lỗi 404](images/07.png)

### Nhật ký Terminal
![Nhật ký Terminal](images/08.png)

## 2. Triển khai trên free host Render
1. Đưa mã nguồn vào NodeJS/Bai04/Bt03 trên GitHub, không tải node_modules.
2. Đăng nhập https://render.com, chọn New > Web Service và kết nối repo NodeJS.
3. Root Directory: `Bai04/Bt03`; Runtime: Node; Build Command: `npm install`; Start Command: `npm start`.
4. Chọn Free nếu tài khoản có gói này, rồi Deploy. Đợi triển khai thành công.
5. Mở URL do Render cấp, thử các route ở phần 1. Trong dashboard dịch vụ chọn Logs để quan sát GET /news, GET /admin, GET /abc và các mã HTTP tương ứng.

Link triển khai thực tế: **[Điền URL Render sau khi deploy thành công]**.

### Website trên Render
![Website Render](images/09.png)

### Server Logs trên Render
![Server Logs](images/10.png)

Các ảnh và URL cần bổ sung từ lần chạy thật trước khi nộp.
