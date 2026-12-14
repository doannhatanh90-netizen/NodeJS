const express=require('express'); const path=require('path'); const app=express();
app.set('view engine','pug'); app.set('views',path.join(__dirname,'views'));
app.use(require('./middleware/logger')); app.use(express.urlencoded({extended:false})); app.use(express.static(path.join(__dirname,'public')));
app.get('/',(req,res)=>res.redirect('/books')); app.use('/books',require('./routes/books'));
app.use((req,res,next)=>next(Object.assign(new Error('Không tìm thấy trang'),{status:404}))); app.use(require('./middleware/error'));
app.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Server ready'));
