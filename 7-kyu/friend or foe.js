function friend(friends){
  
  let result=[];
  
  for(let i = 0; i < friends.length; i++){
    if (friends[i].length != 4){

    }
    else{
      result.push(friends[i]);
    }
  }
  return result;
}
