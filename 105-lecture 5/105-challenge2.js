function loop(value, test, update, body) {
  for (let current = value; test(current); current = update(current)) {
    body(current);
  }
}

loop(
  5,                     
  n => n > 0,            
  n => n - 1,            
  n => console.log(n)    
);
