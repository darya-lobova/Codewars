function warnTheSheep(queue) {
  
  let wolf;
  let message;
  for(let i = 0; i < queue.length; i++){
    if(queue[i] === 'wolf'){
      wolf = i;
    }
  }
  
  if(wolf == queue.length - 1){
    message = 'Pls go away and stop eating my sheep';
  }
  else{
    message = `Oi! Sheep number ${queue.length-wolf-1}! You are about to be eaten by a wolf!`;

  }
  
  return message;

}
