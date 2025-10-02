
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-01
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive
 
function digitsOrLetters(str)
{
    let digits = '0123456789'; 
    let letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let numDigits = 0, numLetters = 0;
    for (let char of str)
    {
        if(digits.includes(char))
        {
            numDigits++;
        }
        else if(letters.includes(char))
        {
            numLetters++;
        }
    }
    if(numDigits > numLetters)
    {
        console.log("digits");
        return "digits";
    }
    else if(numLetters > numDigits)
    {
        console.log("letters");
        return "letters";
    }
    else
    {
        console.log("tie");
        return "tie";
    }
}

// Tests
digitsOrLetters("abc123");
digitsOrLetters("a1b2c3d");
digitsOrLetters("1a2b3c4");
digitsOrLetters("abc123!@#DEF");
digitsOrLetters("H3110 W0R1D");
digitsOrLetters("P455W0RD");