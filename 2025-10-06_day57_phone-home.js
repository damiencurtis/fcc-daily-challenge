
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-10-06
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

/*

    The message travels at 300,000 km/s.
    Each satellite the message passes through adds a 0.5 second transmission delay.

*/

// function
function sendMessage(route) {
    const speed = 300000; // km/s   
    const delayPerSatellite = 0.5; // seconds   
    let distance = 0;
    for (let i = 0; i < route.length; i++)
    {
        distance += Math.abs(route[i] / speed);
    }
    // console.log(Number(distance + (route.length - 1) * delayPerSatellite).toFixed(4));
    return Number(distance + (route.length - 1) * delayPerSatellite).toFixed(4);
} 
// Tests
sendMessage([300000, 300000]); // 2.5
sendMessage([384400, 384400]); // 3.0627
sendMessage([54600000, 54600000]); // 364.5
sendMessage([1000000, 500000000, 1000000]); // 1674.3333
sendMessage([10000, 21339, 50000, 31243, 10000]); // 2.4086
sendMessage([802101, 725994, 112808, 3625770, 481239]); // 21.1597