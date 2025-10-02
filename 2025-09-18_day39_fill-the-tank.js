
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-18
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function costToFill(tankSize, fuelLevel, pricePerGallon)
{
    let TS = tankSize, FL = fuelLevel, PPG = pricePerGallon;
    let cost = "$" + ((TS - FL) * PPG).toFixed(2);
    console.log(cost);
    return cost;
}

// Tests
costToFill(20, 0, 4.00);
costToFill(15, 10, 3.50);
costToFill(18, 9, 3.25);
costToFill(12, 12, 4.99);