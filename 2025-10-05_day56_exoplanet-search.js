
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-05
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

// function
function hasExoplanet(readings)
{
    let lowest = 36; // 36 being 1 higher than the highest possible single reading 0-9/A-Z
    let count = 0;
    let sum = 0;
    for (let char of readings)
    {
        let value = char;
        if (/[A-Z]/.test(char)) 
        {
            value = char.charCodeAt(0) - 55;
            //console.log(value);
        }
        else
        {
            value = Number(char); // convert digit character to number
        }
        if (value < lowest)
        {        
            lowest = value;
        }
        //console.log("Sum: " + sum);
        //console.log("Value: " + value);
        count++;
        sum += value;
    }
    let average = sum / count;
    //console.log("Sum: " + sum + " Count: " + count);
    //console.log("Lowest: " + lowest + " Average: " + average);
    if (lowest <= (average * 0.8))
    {
        console.log(true);
        return true;
    }
    console.log(false);
    return false;   
}

// Tests
hasExoplanet("665544554");
hasExoplanet("FGFFCFFGG");
hasExoplanet("MONOPLONOMONPLNOMPNOMP")
hasExoplanet("FREECODECAMP"); 
hasExoplanet("9AB98AB9BC98A");
hasExoplanet("ZXXWYZXYWYXZEGZXWYZXYGEE");