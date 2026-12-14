const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url !== '/') {
    res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});
    return res.end('404 - Không tìm thấy trang');
  }
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
  res.end(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Thông tin sinh viên</title><style>body{font-family:Arial,sans-serif;background:linear-gradient(135deg,#2563eb,#9333ea);display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.card{background:white;padding:40px;border-radius:20px;text-align:center;box-shadow:0 10px 30px #0003}h1{color:#2563eb}p{font-size:20px}</style></head><body><div class="card"><h1>THÔNG TIN SINH VIÊN</h1><p>Họ tên: Đoàn Mai Nhật Anh</p><p>Mã sinh viên: NHAP_MSSV</p><p>Node.js - HTTP Server</p></div></body></html>`);
});
server.listen(3000, () => console.log('Server: http://localhost:3000'));
