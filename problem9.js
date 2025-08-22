  // Problem 9: Find the Factorial of a Number
  function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
      result *= i;
    }
    return result;
  }
 factorial(5); // 120