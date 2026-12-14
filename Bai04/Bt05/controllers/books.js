const model=require('../models/book');
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
function get(req){const b=model.get(req.params.id);if(!b)throw fail('Không tìm thấy sách',404);return b;}
function validate(body){const data={};for(const k of ['name','author','category']){if(typeof body[k]!=='string'||!body[k].trim()||body[k].length>200)throw fail('Thông tin sách không hợp lệ');data[k]=body[k].trim();}for(const k of ['year','quantity']){if(typeof body[k]!=='string'||!/^\d+$/.test(body[k]))throw fail('Năm và số lượng phải là số nguyên');data[k]=Number(body[k]);if(!Number.isSafeInteger(data[k]))throw fail('Số quá lớn');}if(data.year<1||data.year>new Date().getFullYear()||data.quantity<0)throw fail('Năm xuất bản hoặc số lượng không hợp lệ');return data;}
exports.list=(req,res)=>{const q=String(req.query.search||'');res.render('list',{books:model.all().filter(b=>[b.name,b.author,b.category,String(b.id)].some(x=>x.toLowerCase().includes(q.toLowerCase()))),q});};
exports.detail=(req,res)=>res.render('detail',{book:get(req)});
exports.form=(req,res)=>res.render('form',{book:req.params.id?get(req):{},editing:!!req.params.id});
exports.add=(req,res)=>{model.add(validate(req.body));res.redirect('/books');};
exports.update=(req,res)=>{model.update(get(req),validate(req.body));res.redirect('/books');};
exports.remove=(req,res)=>{model.remove(get(req));res.redirect('/books');};
