wqA => {
  Object.defineProperty(wqA, "__esModule", {
    value: true
  });
  wqA.getSSOTokenFilepath = undefined;
  var nq9 = X1("crypto");
  var aq9 = X1("path");
  var sq9 = Cn();
  var rq9 = A => {
    let Q = nq9.createHash("sha1").update(A).digest("hex");
    return aq9.join(sq9.getHomeDir(), ".aws", "sso", "cache", `${Q}.json`);
  };
  wqA.getSSOTokenFilepath = rq9;
}