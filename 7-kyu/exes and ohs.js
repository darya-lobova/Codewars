function XO(str) {
  let count_x = 0;
  let count_o = 0;
  
  for(let i=0; i < str.length; i++){
    if(str[i] === 'x' || str[i] === 'X'){
      count_x+=1;
    }
    else if(str[i] === 'o' || str[i] === 'O'){
      count_o+=1;
    }
  }
  return count_x === count_o ? true : false;
}
