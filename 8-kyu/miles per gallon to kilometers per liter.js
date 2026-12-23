function converter (mpg) {
  const mile = 1.609344;
  const gallon = 4.54609188;
  
  let kpl = (mpg * mile) / gallon;
  
  return kpl;
  
}
