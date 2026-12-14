const router = require('express').Router();
const model = require('../models/calculatorModel');
router.get('/',(req,res)=>res.render('calculator',{}));
router.post('/calculate',(req,res)=>{
  const {num1,num2,operation}=req.body;
  try {
    if(!num1?.trim()||!num2?.trim()) throw new Error('Vui lòng nhập đủ hai số');
    const result=model.calculate(Number(num1),Number(num2),operation);
    res.render('calculator',{num1,num2,result});
  } catch(e){res.status(400).render('calculator',{num1,num2,error:e.message});}
});
module.exports=router;
