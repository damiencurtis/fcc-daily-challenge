
// https://www.freecodecamp.org/learn/daily-coding-challenge/2025-09-21
// https://www.freecodecamp.org/learn/daily-coding-challenge/archive

function numberOfVideos(vs, vu, ds, du)
{
  // convert all video units (vu) to MB
  if(vu == "KB")
  {
    vs = vs / 1000;
  }
  else if(vu == "GB")
  {
    vs = vs * 1000;
  }
  else if(vu != "MB")
  {
    console.log("Invalid video unit");
    return "Invalid video unit";
  }
  if(du == "GB")
  {
    ds = ds * 1000;
  }
  else if(du == "TB")
  {
    ds = (ds * 1000) * 1000;
  }
  else
  {
    console.log("Invalid drive unit");
    return "Invalid drive unit";
  }
  console.log(Math.trunc(ds / vs));
  return Math.trunc(ds / vs);
}

// Tests
numberOfVideos(500, "MB", 100, "GB");
numberOfVideos(1, "TB", 10, "TB");
numberOfVideos(2000, "MB", 100000, "MB");
numberOfVideos(500000, "KB", 2, "TB");
numberOfVideos(1.5, "GB", 2.2, "TB");