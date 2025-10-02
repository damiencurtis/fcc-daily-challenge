
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-24
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function isPerfectSquare(n) {
  // Check if the number is negative, negative numbers cannot be a perfect square
  if (n < 0){
    console.log(false);
        return false;
    }

  // Retrieve the square root of the number
  const root = Math.sqrt(n);

  // Check if the number is an integer, if its not its not a perfect square
  console.log(true);
  return Number.isInteger(root);
}

// Tests
isPerfectSquare(49); 
isPerfectSquare(1); 
isPerfectSquare(2);
isPerfectSquare(99); 
isPerfectSquare(-9); 
isPerfectSquare(0); 
isPerfectSquare(25281);
