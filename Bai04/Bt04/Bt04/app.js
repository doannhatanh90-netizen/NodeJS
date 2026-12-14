const express = require('express');
const path = require('path');
const app = express();
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({extended:false}));
app.get('/', (req,res) => res.render('index',{values:{}, result:null,error:null}));
app.post('/calculate', (req,res,next) => {
  const values = req.body || {};
  const name = typeof values.name === 'string' ? values.name.trim() : '';
  const scores = ['regular','midterm','final'].map(k => typeof values[k] === 'string' && values[k].trim() !== '' ? Number(values[k]) : NaN);
  if (!name || name.length > 100 || scores.some(n => !Number.isFinite(n) || n < 0 || n > 10)) {
    return next(Object.assign(new Error('Vui lòng nhập họ tên (tối đa 100 ký tự) và đầy đủ điểm từ 0 đến 10.'),{status:400,values}));
  }
  const average = Number((scores[0]*.2 + scores[1]*.3 + scores[2]*.5).toFixed(2));
  const rank = average >= 9 ? 'Xuất sắc' : average >= 8 ? 'Giỏi' : average >= 6.5 ? 'Khá' : average >= 5 ? 'Trung bình' : 'Yếu';
  res.render('index',{values,result:{name,average:average.toFixed(2),rank},error:null});
});
app.use((req,res,next)=>next(Object.assign(new Error('Không tìm thấy trang.'),{status:404})));
app.use((err,req,res,next)=>{
  if(res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).render('index',{values:err.values || {},result:null,error:status === 500 ? 'Lỗi máy chủ.' : err.message});
});
app.listen(process.env.PORT || 3000,()=>console.log('Server running on port '+(process.env.PORT || 3000)));
