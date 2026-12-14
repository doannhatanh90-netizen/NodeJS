const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname,'public')));
const pages = [
 ['/', 'Trang chủ', 'Xin chào, mình là Nhật Anh!', 'Sinh viên công nghệ thông tin • Bài thực hành Express Framework', ['Khám phá hồ sơ cá nhân','Tìm hiểu kỹ năng và sở thích','Kết nối qua trang liên hệ']],
 ['/about','Giới thiệu','Đoàn Mai Nhật Anh','Hồ sơ cá nhân', ['Định hướng: phát triển ứng dụng web','Mục tiêu: nâng cao kỹ năng lập trình','Bài thực hành: Node.js và Express']],
 ['/skills','Kỹ năng','Kỹ năng công nghệ','Các nội dung học tập và thực hành', ['HTML / CSS – thiết kế giao diện','JavaScript / Node.js – lập trình web','Express – xây dựng route','SQL – cơ sở dữ liệu']],
 ['/hobbies','Sở thích','Khám phá mỗi ngày','Những hoạt động gợi ý cho hồ sơ cá nhân', ['Tìm hiểu công nghệ','Lập trình dự án nhỏ','Nghe nhạc và đọc sách']],
 ['/contact','Liên hệ','Kết nối với Nhật Anh','Thông tin liên hệ', ['Họ tên: Đoàn Mai Nhật Anh','Liên hệ qua hồ sơ GitHub của sinh viên','Email: cập nhật thông tin cá nhân trước khi nộp']]
];
function layout(page, active){const [url,label,title,desc,items]=page;return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${label} | Nhật Anh</title><link rel="stylesheet" href="/style.css"></head><body><header><a class="brand" href="/">NA<span>.</span></a><nav>${pages.map(p=>`<a class="${p[0]===active?'active':''}" href="${p[0]}">${p[1]}</a>`).join('')}</nav></header><main><section class="hero"><div class="tag">NODE.JS / EXPRESS • BT01</div><h1>${title}</h1><p>${desc}</p><a class="btn" href="${active==='/'?'/about':'/'}">${active==='/'?'Khám phá hồ sơ':'Về trang chủ'} →</a></section><section class="cards">${items.map((s,i)=>`<article><small>0${i+1}</small><h2>${s}</h2></article>`).join('')}</section></main><footer>Đoàn Mai Nhật Anh • Bai04 / Bt01 • Express Framework</footer></body></html>`;}
for(const page of pages) app.get(page[0],(req,res)=>res.status(200).send(layout(page,page[0])));
app.use((req,res)=>res.status(404).send(layout(['','404','404 — Không tìm thấy trang','Đường dẫn bạn yêu cầu không tồn tại.',['Hãy sử dụng menu để tiếp tục.']],null)));
const port=process.env.PORT || 3000;
app.listen(port,'0.0.0.0',()=>console.log(`Server: http://localhost:${port}`));
