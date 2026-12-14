const express = require('express');
const app = express();
app.engine('handlebars', require('express-handlebars').engine({defaultLayout:false}));
app.set('views', require('path').join(__dirname,'views'));
app.set('view engine','handlebars');
app.get('/', (req,res) => res.render('index', {title:'Express Template Engine', message:'Hello, Express!'}));
app.listen(3000, () => console.log('Server: http://localhost:3000'));
