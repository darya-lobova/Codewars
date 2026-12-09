function rowSumOddNumbers(n) {
	const first_n = n**2 - n + 1;
  const last_n = n**2 + n - 1;
  let sum = last_n;
  
  for(let i = first_n; i < last_n; i+=2){
    sum += i;
  }
  return sum;
}
