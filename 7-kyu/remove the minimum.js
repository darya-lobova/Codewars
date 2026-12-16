function removeSmallest(numbers) {
  let minIndex = 0;
  
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < numbers[minIndex]) {
      minIndex = i;
    }
  }

  let result = [];
  for (let i = 0; i < numbers.length; i++) {
    if (i !== minIndex) {
      result.push(numbers[i]);
    }
  }

  return result;
}
