const express = require('express');
const app = express();
app.use((req,res,next) => { console.log(req.method, req.url); next(); });
app.get('/', (req,res) => res.send('Chào mừng đến với ứng dụng Express!'));
app.listen(3000, () => console.log('Server: http://localhost:3000'));
