
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-04
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

// function
function classification(temp) {

/*
    "O": 30,000 K or higher
    "B": 10,000 K - 29,999 K
    "A": 7,500 K - 9,999 K
    "F": 6,000 K - 7,499 K
    "G": 5,200 K - 5,999 K
    "K": 3,700 K - 5,199 K
    "M": 0 K - 3,699 K
*/
    if (temp >= 30000)
    {
        // console.log("O");
        return "O";
    }
    else if (temp >= 10000)
    {
        // console.log("B");
        return "B";
    }
    else if (temp >= 7500)
    {
        // console.log("A");
        return "A";
    }
    else if (temp >= 6000)
    {
        // console.log("F");
        return "F";
    }
    else if (temp >= 5200)
    {
        // console.log("G");   
        return "G";
    }
    else if (temp >= 3700)
    {
        // console.log("K");   
        return "K";
    }
    else
    {
        // console.log("M");   
        return "M";
    }
}

// Tests

classification(5778); // should return "G".
classification(2400); // should return "M".
classification(9999); // should return "A".
classification(3700); // should return "K".
classification(3699); // should return "M".
classification(210000); // should return "O".
classification(6000); // should return "F".
classification(11432); // should return "B".