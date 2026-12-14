# Bài 04 – Express Framework – Baitapvidu

**Sinh viên:** Đoàn Mai Nhật Anh

Tài liệu: https://hoctructuyencntt.github.io/NodeJS/Bai04.html

## 1. Khởi tạo và cài đặt

Mở thư mục Baitapvidu trong VS Code. Dự án đã có package.json. Lệnh khởi tạo khi làm từ đầu là `npm init -y`. Với mã nguồn này chỉ cần chạy:

```bash
npm install
```

Các thư viện: express, pug, express-handlebars, body-parser. Mỗi ví dụ sử dụng cổng 3000; nhấn Ctrl+C để dừng trước khi chạy ví dụ tiếp theo.

## 2. Thực hiện và ghi nhận kết quả

Ảnh bên dưới cần được sinh viên chụp thật trên máy cá nhân, lưu đúng tên trong images/. Các kết quả mô tả là kết quả dự kiến, chưa phải xác nhận đã chạy trên máy sinh viên.

### Ảnh 01

Lệnh: `npm install`

Kiểm tra: Terminal cài thư viện.

![Ảnh 01](images/anh01.png)

### Ảnh 02

Lệnh: `node app.js`

Kiểm tra: http://localhost:3000 — Hello, Express!.

![Ảnh 02](images/anh02.png)

### Ảnh 03

Lệnh: `node express_route.js`

Kiểm tra: http://localhost:3000/about.

![Ảnh 03](images/anh03.png)

### Ảnh 04

Lệnh: `node express_route.js`

Kiểm tra: http://localhost:3000/users?name=Minh.

![Ảnh 04](images/anh04.png)

### Ảnh 05

Lệnh: `node express_route.js`

Kiểm tra: http://localhost:3000/abc — 404.

![Ảnh 05](images/anh05.png)

### Ảnh 06

Lệnh: `node express_middleware.js`

Kiểm tra: Trang chủ và Terminal ghi log.

![Ảnh 06](images/anh06.png)

### Ảnh 07

Lệnh: `node express_pug.js`

Kiểm tra: http://localhost:3000 — Pug.

![Ảnh 07](images/anh07.png)

### Ảnh 08

Lệnh: `node express_handlebars.js`

Kiểm tra: http://localhost:3000 — Handlebars.

![Ảnh 08](images/anh08.png)

### Ảnh 09

Lệnh: `node express_errorhandling.js`

Kiểm tra: Nhập 10 và 2, Submit — Result: 5.

![Ảnh 09](images/anh09.png)

### Ảnh 10

Lệnh: `node express_errorhandling.js`

Kiểm tra: Nhập 1 và 0, Submit — Invalid input.

![Ảnh 10](images/anh10.png)

### Ảnh 11

Lệnh: `npm run mvc`

Kiểm tra: http://localhost:3000/calculator — nhập 10 và 5, cộng ra 15.

![Ảnh 11](images/anh11.png)

### Ảnh 12

Lệnh: `npm run mvc`

Kiểm tra: Kiểm tra trừ 5, nhân 50, chia 2 và chia cho 0.

![Ảnh 12](images/anh12.png)

## 3. Kiểm tra bổ sung

- Route `/` hiển thị Trang chủ.
- MVC tách Model (tính toán), View (Pug), Controller (nhận yêu cầu và gọi Model); CSS nằm trong public.
- MVC dùng POST `/calculator/calculate` và kiểm tra dữ liệu đầu vào.
- Error Handling trả HTTP 400 khi chia cho 0 hoặc thiếu dữ liệu.

## 4. Nộp bài

Đưa thư mục Baitapvidu vào NodeJS/Bai04 trên GitHub, gồm mã nguồn, package.json, Readme.md và ảnh thật. Không tải node_modules lên GitHub.
