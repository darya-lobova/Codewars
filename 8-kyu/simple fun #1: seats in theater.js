function seatsInTheater(nCols, nRows, col, row) {

  let cols_blocked = nCols - col + 1;
  let rows_blocked = nRows - row ;
  
  let result = cols_blocked * rows_blocked;
  
  return result;
  
  
}
