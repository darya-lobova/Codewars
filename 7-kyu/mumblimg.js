function accum(s) {
  let result = '';

  for (let i = 0; i < s.length; i++) {
  
    if (i > 0) {
      result += '-';
    }

    result += s[i].toUpperCase();

    for (let j = 0; j < i; j++) {
      result += s[i].toLowerCase();
    }
  }

  return result;
}
