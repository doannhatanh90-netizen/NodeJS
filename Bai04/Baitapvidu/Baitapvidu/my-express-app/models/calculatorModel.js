exports.calculate = (a,b,operation) => {
  if (!Number.isFinite(a)||!Number.isFinite(b)) throw new Error('Vui lòng nhập hai số hợp lệ');
  switch(operation){
    case 'add': return a+b;
    case 'subtract': return a-b;
    case 'multiply': return a*b;
    case 'divide': if(b===0) throw new Error('Không thể chia cho 0'); return a/b;
    default: throw new Error('Phép tính không hợp lệ');
  }
};
