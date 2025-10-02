
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-25
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function secondLargest(arr)
{
  let b = -Infinity; // biggest
		let sb = -Infinity; // second_biggest
  for (const num of arr)
  {
    if(num > b)
    {
      sb = b;
      b = num;      
    }
    else if(num > sb && num != b)
    {
      sb = num;
    }
  }
  console.log(sb);
  return sb;
}

// Tests
secondLargest([1, 2, 3, 4]);
secondLargest([20, 139, 94, 67, 31]);
secondLargest([2, 3, 4, 6, 6]);
secondLargest([10, -17, 55.5, 44, 91, 0]);
secondLargest([1, 0, -1, 0, 1, 0, -1, 1, 0]);