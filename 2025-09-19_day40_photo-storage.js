
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-19
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function numberOfPhotos(photoSizeMb, hardDriveSizeGb) {

let mb = photoSizeMb, gb = hardDriveSizeGb, num = Math.trunc(gb * 1000 / mb);
console.log(num);
return num;
}

// Tests
numberOfPhotos(1, 1); 
numberOfPhotos(2, 1); 
numberOfPhotos(4, 256); 
numberOfPhotos(3.5, 750); 
numberOfPhotos(3.5, 5.5); 