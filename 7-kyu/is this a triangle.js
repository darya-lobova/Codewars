function isTriangle(a,b,c){

  if(a <= 0 || b <= 0 || c <= 0
    || (a >= (b+c)) || (b >= (a+c)) || (c >= (b+a))){
    return false;
}
  else{
    return true;
  }
  
}
