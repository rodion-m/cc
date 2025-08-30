NqA => {
  Object.defineProperty(NqA, "__esModule", {
    value: true
  });
  NqA.getSSOTokenFromFile = undefined;
  var oq9 = X1("fs");
  var tq9 = Oe1();
  var {
    readFile: eq9
  } = oq9.promises;
  var AN9 = async A => {
    let B = tq9.getSSOTokenFilepath(A);
    let Q = await eq9(B, "utf8");
    return JSON.parse(Q);
  };
  NqA.getSSOTokenFromFile = AN9;
}