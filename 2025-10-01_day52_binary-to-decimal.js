
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-01
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function toDecimal(binary) {
    let decimal = 0;
    for (let i = 0; i < binary.length; i++)
    {   
        if(binary[i] !== '0')
        {
            decimal += 2 ** (binary.length - 1 - i);
            // console.log(i);
        }
    }
    console.log(decimal);  
    return decimal;
}

// Tests
toDecimal("101"); // should return 5.
toDecimal("1010"); // should return 10.
toDecimal("10010"); // should return 18.
toDecimal("1010101"); // should return 85.