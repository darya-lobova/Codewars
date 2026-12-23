function divisibleBy(numbers, divisor){

  let result_array = [];
  
  for(let i = 0; i < numbers.length; i++){
    if(numbers[i] % divisor === 0){
      result_array.push(numbers[i]);
    }
  }
  return result_array;
}
