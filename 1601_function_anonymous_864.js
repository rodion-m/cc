vqA => {
  Object.defineProperty(vqA, "__esModule", {
    value: true
  });
  vqA.slurpFile = undefined;
  var KN9 = X1("fs");
  var {
    readFile: HN9
  } = KN9.promises;
  var Re1 = {};
  var zN9 = (A, B) => {
    if (!Re1[A] || B?.ignoreCache) {
      Re1[A] = HN9(A, "utf8");
    }
    return Re1[A];
  };
  vqA.slurpFile = zN9;
}