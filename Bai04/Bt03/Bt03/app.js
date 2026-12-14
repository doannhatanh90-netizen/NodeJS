const express = require('express');
const path = require('path');
const app = express();
let total = 0;
const logs = [];
app.use((req,res,next)=>{
  total++;
  const entry = {time:new Date().toISOString(), method:req.method, path:req.path};
  logs.unshift(entry); if(logs.length>30) logs.pop();
  res.on('finish',()=>console.log(`${entry.time} ${entry.method} ${entry.path} HTTP ${res.statusCode}`));
  next();
});
app.use(express.static(path.join(__dirname,'public')));
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function page(title,body,status=200){return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="stylesheet" href="/style.css"></head><body><header><b>NA / EXPRESS LAB</b><nav><a href="/">Trang chủ</a><a href="/news">Tin tức</a><a href="/admin">Quản trị</a><a href="/stats">Thống kê</a></nav></header><main><span class="tag">BT03 • HTTP ${status}</span><h1>${title}</h1>${body}</main><footer>Đoàn Mai Nhật Anh • NodeJS / Bai04 / Bt03</footer></body></html>`;}
app.get('/',(req,res)=>res.send(page('Middleware Lab','<p>Khám phá nhật ký truy cập, bộ đếm yêu cầu và kiểm soát quyền quản trị với Express.</p><div class="cards"><a href="/news">01 / Tin tức</a><a href="/admin">02 / Quản trị</a><a href="/stats">03 / Thống kê</a></div>')));
app.get('/news',(req,res)=>res.send(page('Tin tức công nghệ','<article><h2>Express Framework</h2><p>Xây dựng ứng dụng web với route và middleware.</p></article><article><h2>Node.js</h2><p>JavaScript phía máy chủ và xử lý yêu cầu HTTP.</p></article>')));
function authorize(req,res,next){if(req.query.code==='123456')return next();res.status(403).send(page('403 — Truy cập bị từ chối','<p>Nhập mã truy cập giả lập để vào trang quản trị.</p><form action="/admin"><input name="code" type="password" required placeholder="Mã truy cập"><button>Truy cập</button></form>',403));}
app.get('/admin',authorize,(req,res)=>res.send(page('Trang quản trị','<p>Đã xác thực mã truy cập thành công.</p><a class="tag" href="/stats">Xem thống kê</a>')));
app.get('/stats',(req,res)=>res.send(page('Thống kê truy cập',`<p>Tổng số yêu cầu HTTP kể từ khi khởi động (bao gồm tài nguyên tĩnh):</p><strong class="count">${total}</strong><p>30 yêu cầu gần nhất</p><div class="scroll"><table><thead><tr><th>Thời gian UTC</th><th>Phương thức</th><th>Đường dẫn</th></tr></thead><tbody>${logs.map(l=>`<tr><td>${escape(l.time)}</td><td>${escape(l.method)}</td><td>${escape(l.path)}</td></tr>`).join('')}</tbody></table></div>`)));
app.use((req,res)=>res.status(404).send(page('404 — Không tìm thấy','<p>Đường dẫn không tồn tại.</p><a href="/">Về trang chủ</a>',404)));
app.listen(process.env.PORT || 3000,'0.0.0.0',()=>console.log('Server started on port '+(process.env.PORT || 3000)));
