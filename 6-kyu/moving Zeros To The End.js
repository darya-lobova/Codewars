function moveZeros(arr) {
  
  function filterZeros (number,index,array)  {
    return number !== 0;
  }
  
  let result_arr = arr.filter(filterZeros);
  console.log(result_arr);
  
  let count = 0;
  
  for(let i = 0; i < arr.length; i++){
    if(arr[i] === 0){
      count++;
    }
  }
  
  for(let i = 1; i <= count; i++){
    result_arr[result_arr.length] = 0;
  }
  
  return result_arr;
}
