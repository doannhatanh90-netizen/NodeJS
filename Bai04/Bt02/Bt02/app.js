const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname,'public')));
const products = [
['Laptop ASUS',15990000,'Laptop'],['Laptop Dell',18990000,'Laptop'],['Laptop Lenovo',12990000,'Laptop'],['iPhone 15',17990000,'Điện thoại'],['Samsung Galaxy A55',8990000,'Điện thoại'],['Xiaomi Redmi Note',4990000,'Điện thoại'],['Chuột Logitech',350000,'Phụ kiện'],['Bàn phím cơ',890000,'Phụ kiện'],['Tai nghe Sony',1490000,'Âm thanh'],['Loa JBL',1990000,'Âm thanh'],['Màn hình LG',3990000,'Màn hình'],['SSD Kingston',1290000,'Linh kiện']
].map(([name,price,category],i)=>({id:i+1,name,price,category}));
const money=n=>n.toLocaleString('vi-VN')+' ₫';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=(title,body)=>`<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><link rel="stylesheet" href="/style.css"></head><body><header><strong>NHAT ANH / TECH</strong><nav><a href="/">Trang chủ</a><a href="/products">Sản phẩm</a></nav></header><main><h1>${title}</h1><section class="tools"><form action="/search"><input name="name" placeholder="Tên sản phẩm" required><button>Tìm kiếm</button></form><form action="/filter"><input type="number" name="maxPrice" min="0" placeholder="Giá tối đa (VNĐ)" required><button>Lọc giá</button></form></section>${body}</main><footer>Đoàn Mai Nhật Anh • NodeJS / Bai04 / Bt02</footer></body></html>`;
const card=p=>`<article><div class="symbol">${p.category==='Laptop'?'💻':p.category==='Điện thoại'?'📱':'⚡'}</div><small>SP${String(p.id).padStart(2,'0')} · ${p.category}</small><h2>${p.name}</h2><strong class="price">${money(p.price)}</strong><p><a class="btn" href="/products/${p.id}">Xem chi tiết</a></p></article>`;
const listing=(res,title,items)=>res.status(200).send(page(title,`<p>${items.length} sản phẩm</p>${items.length?`<div class="grid">${items.map(card).join('')}</div>`:'<p>Không tìm thấy sản phẩm phù hợp.</p><a href="/products">Xem tất cả sản phẩm</a>'}`));
app.get('/',(req,res)=>res.send(page('Cửa hàng công nghệ Nhật Anh','<section class="hero"><h2>Công nghệ cho cuộc sống</h2><p>Khám phá 12 sản phẩm và tìm kiếm theo nhu cầu của bạn.</p><a class="btn" href="/products">Khám phá sản phẩm</a></section>')));
app.get('/products',(req,res)=>listing(res,'Danh sách sản phẩm',products));
app.get('/products/:id',(req,res)=>{const p=products.find(p=>String(p.id)===req.params.id);if(!p)return res.status(404).send(page('404 – Không tìm thấy sản phẩm','<a href="/products">Quay lại danh sách</a>'));res.send(page('Chi tiết sản phẩm',card(p)+`<p>Mã sản phẩm: ${p.id}</p><p>Danh mục: ${p.category}</p><a href="/products">Quay lại danh sách</a>`));});
app.get('/search',(req,res)=>{const name=typeof req.query.name==='string'?req.query.name.trim():'';if(!name)return res.status(400).send(page('400 – Vui lòng nhập tên sản phẩm',''));listing(res,'Tìm kiếm: '+esc(name),products.filter(p=>p.name.toLowerCase().includes(name.toLowerCase())));});
app.get('/filter',(req,res)=>{const raw=req.query.maxPrice;const max=Number(raw);if(typeof raw!=='string'||!raw.trim()||!Number.isFinite(max)||max<0)return res.status(400).send(page('400 – Giá không hợp lệ',''));listing(res,'Giá tối đa: '+money(max),products.filter(p=>p.price<=max));});
app.use((req,res)=>res.status(404).send(page('404 – Không tìm thấy trang','<a href="/">Về trang chủ</a>')));
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Server: http://localhost:${port}`));
