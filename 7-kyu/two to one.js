function longest(s1, s2) {

  const sum = s1+s2;
  const sum_arr = sum.split('');
  console.log(sum_arr);
  
  const set = new Set(sum_arr); 
  
  const arr = Array.from(set);
  
  return arr.sort().join('');
  
}
