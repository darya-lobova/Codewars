function isIsogram(str){
  let s = str.UpperCase();
  let arr = s.split('');
  for(let i = 0; i < arr.length; i++){
    if(arr[0] === arr[i+1]){
      return false;
    }
  }
  return true;
}
