  // Problem 3: Check for Palindrome
  function isPalindrome(str) {
    let reversed = str.split("").reverse().join("");
    return str === reversed;
  }
  isPalindrome("madam"); // true
 isPalindrome("hello"); // false