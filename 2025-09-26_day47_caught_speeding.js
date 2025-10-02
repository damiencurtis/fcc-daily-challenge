
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-26
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function speeding(speeds, limit)
{
    let count = 0, dif = 0;
    for(let i = 0; i < speeds.length; i++)
    {
        if(speeds[i] > limit)
        {
            count++;
            dif+= speeds[i] - limit;
        }
    }
    if(dif > 0)
    {
        dif = dif / count;
    }
    console.log([count, dif]);
    return [count, dif];
}

// Tests
speeding([50, 60, 55], 60);
speeding([58, 50, 60, 55], 55);
speeding([61, 81, 74, 88, 65, 71, 68], 70);
speeding([100, 105, 95, 102], 100);
speeding([40, 45, 44, 50, 112, 39], 55);