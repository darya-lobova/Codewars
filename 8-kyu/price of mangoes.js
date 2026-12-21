function mango(quantity, price){
  let result = 0;
  for(let i = 1; i<= quantity; i++){
    if(i % 3 == 0 ){
      result+=0;
    }
    else{
      result+=price;
    }
  }
  return result;
}
