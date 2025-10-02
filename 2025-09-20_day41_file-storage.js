
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-20
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function numberOfFiles(fileSize, fileUnit, driveSizeGb) {
  let fs = fileSize, fu = fileUnit, ds = driveSizeGb;
  // convert all file units to MB
  if(fu == "B")
  {
    fs = fs / 1000000;
  }
  if(fu == "KB")
  {
    fs = fs / 1000;
  }
  //console.log(Math.trunc((ds * 1000) / fs));
  return Math.trunc((ds * 1000) / fs);
}

// Tests
numberOfFiles(500, "KB", 1);
numberOfFiles(50000, "B", 1);
numberOfFiles(5, "MB", 1);
numberOfFiles(4096, "B", 1.5);
numberOfFiles(220.5, "KB", 100);
numberOfFiles(4.5, "MB", 750);