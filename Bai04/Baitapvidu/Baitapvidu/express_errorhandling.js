const express = require('express');
const app = express();
app.use(require('body-parser').urlencoded({extended:false}));
app.get('/', (req,res) => res.send(`<form method="post" action="/divide"><label>Dividend <input name="dividend" type="number" step="any"></label><br><label>Divisor <input name="divisor" type="number" step="any"></label><br><button>Submit</button></form>`));
app.post('/divide', (req,res,next) => {
  const {dividend,divisor} = req.body;
  const a = Number(dividend), b = Number(divisor);
  if (!dividend?.trim() || !divisor?.trim() || !Number.isFinite(a) || !Number.isFinite(b) || b===0) return next(Object.assign(new Error('Invalid input'),{status:400}));
  res.send(`Result: ${a/b}`);
});
app.use((err,req,res,next) => res.status(err.status || 500).send(err.status ? err.message : 'Internal Server Error'));
app.listen(3000, () => console.log('Server: http://localhost:3000'));
