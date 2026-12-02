// return masked string
function maskify(cc) {

  let result = cc;
  result = result.split('');
  
  for(let i = 0; i < cc.length - 4; i++){
    result[i] = '#';
  }
  
  result = result.toString();
  result = result.replaceAll(',', '');
  
  return result;
}
