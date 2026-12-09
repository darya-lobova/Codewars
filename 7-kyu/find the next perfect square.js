function findNextSquare(sq) {
  
  if(Number.isInteger(Math.sqrt(sq)) === false){
    return -1;
  }
    
  const a = Math.sqrt(sq);
  
  return (a+1)*(a+1);
}
