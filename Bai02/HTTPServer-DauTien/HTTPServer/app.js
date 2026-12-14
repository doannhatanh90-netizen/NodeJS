const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>HTTP Server</title><style>body{background:#172554;color:white;font-family:Arial,sans-serif;text-align:center;padding-top:150px}h1{color:#38bdf8}</style></head><body><h1>NODE.JS HTTP SERVER</h1><h2>Sinh viên: Đoàn Mai Nhật Anh</h2><p>Server đang chạy tại cổng 3000</p></body></html>`);
});
server.listen(3000, () => console.log('Server running at http://localhost:3000'));
