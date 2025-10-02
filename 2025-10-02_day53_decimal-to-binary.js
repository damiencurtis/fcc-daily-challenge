
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-02
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function toBinary(decimal) {
    let binary = '';
    while (decimal > 0)
    {
        binary = (decimal % 2) + binary;
        decimal = Math.floor(decimal / 2);
    }
    console.log(binary);
    return binary;
}

// Tests
toBinary(5);
toBinary(12); 
toBinary(15);
toBinary(99); 