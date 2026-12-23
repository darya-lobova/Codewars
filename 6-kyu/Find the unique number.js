function findUniq(arr) {
  let result;
  
  const unique_arr = Array.from(new Set(arr));
 
  for(let i = 0; i < unique_arr.length; i++){
    const element = unique_arr[i]
    
    const a = arr.filter(  function filterUnique(number, array, index){
      
    return element === number
    })
    
    if(a.length === 1) {
        result = element;
        break
      }
    }
  return result;
}
