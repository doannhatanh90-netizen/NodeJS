# Bai04 – Bt02: Quản lý sản phẩm
Sinh viên: Đoàn Mai Nhật Anh

## 1. Thực hiện trên localhost
Yêu cầu Node.js 18 trở lên. Mở thư mục chứa package.json trong VS Code.
Lệnh khởi tạo dự án từ đầu: `npm init -y`, `npm install express` (package.json đã được chuẩn bị).

```bash
npm install
npm start
```

Dữ liệu mẫu gồm 12 sản phẩm với id, name, price, category. Giá tính bằng VNĐ. Express xử lý route, tìm kiếm không phân biệt hoa thường, lọc giá và lỗi 404.

| Ảnh cần chụp | Đường dẫn hoặc thao tác |
|---|---|
| 01.png | Terminal npm install và npm start |
| 02.png | http://localhost:3000/products |
| 03.png | http://localhost:3000/products/1 |
| 04.png | http://localhost:3000/search?name=laptop |
| 05.png | http://localhost:3000/filter?maxPrice=5000000 |
| 06.png | http://localhost:3000/products/999 |
| 07.png | http://localhost:3000/search?name=xyz |

Lưu ảnh thật vào images, rồi bổ sung vào README theo mẫu `![Danh sách](images/02.png)`.
Kiểm tra HTTP 404 bằng terminal thứ hai: `curl.exe -i http://localhost:3000/products/999`.

## 2. Triển khai trên free host (Render)
1. Đăng mã nguồn vào GitHub theo đường dẫn NodeJS/Bai04/Bt02. Không tải node_modules.
2. Đăng nhập https://render.com bằng GitHub, chọn New > Web Service và kết nối repo NodeJS.
3. Root Directory: `Bai04/Bt02`; Runtime: Node; Build Command: `npm install`; Start Command: `npm start`.
4. Chọn Free nếu có, tạo dịch vụ và đợi triển khai thành công.
5. Mở URL Render và kiểm tra các route tương tự localhost.
6. Chụp ảnh 08.png (deploy thành công) và 09.png (website trên Render), lưu vào images và chèn ảnh vào README.

Link ứng dụng đã triển khai: **[Điền URL Render thực tế sau khi deploy]**.

Chưa có ảnh chạy thực tế hoặc URL hosting; cần bổ sung trước khi nộp.
