function sumFibs(num) {
  if (num < 0) return 0;
 
  let sum = 0;
  let prev = 0;
  let current = 1;
 
  while (current <= num) {
    if (current % 2 !== 0) {
      sum += current;
    }
 
    const next = prev + current;
    prev = current;
    current = next;
  }
 
  return sum;
}


console.log(sumFibs(1));
console.log(sumFibs(75024));
console.log(sumFibs(-1));