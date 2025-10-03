
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-03
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function checkStrength(password) {

    /*
      It is at least 8 characters long.
      It contains both uppercase and lowercase letters.
      It contains at least one number.
      It contains at least one special character from this set: !, @, #, $, %, ^, &, or *.
    */

// Regular expressions to check the conditions
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[!@#$%^&*]/.test(password);
    let count = 0;

    if (password.length >= 8)
    {
        count++;
    }
    if (hasUpper && hasLower)
    {
        count++;
    }
    if (hasNumber)
    {
        count++;
    }
    if (hasSpecial)
    {
        count++;
    }
    //console.log("count was : " + count + " for password: " + password); 
    if (count === 4) {
        //console.log("strong");
        return "strong";
    }
    else if (count >= 2 && count <= 3) {
        //console.log("medium");
        return "medium";
    }
    //console.log("weak");
    return "weak";
  }

// Tests
checkStrength("123456"); // "weak"
checkStrength("pass!!!"); // "weak"
checkStrength("Qwerty"); // "weak"
checkStrength("PASSWORD"); // "weak"
checkStrength("PASSWORD!"); // "medium"
checkStrength("PassWord%^!"); // "medium"
checkStrength("qwerty12345"); // "medium"
checkStrength("PASSWORD!"); // "medium"
checkStrength("PASSWORD!"); // "medium"
checkStrength("S3cur3P@ssw0rd"); // "strong"
checkStrength("C0d3&Fun!"); // "strong"

// this is a test for git
