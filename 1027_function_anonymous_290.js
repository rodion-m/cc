Ga0 => {
  Object.defineProperty(Ga0, "__esModule", {
    value: true
  });
  var ZK1 = X1("fs");
  var Mp1 = X1("path");
  function FSQ(A) {
    let B = Mp1.resolve(A);
    if (!ZK1.existsSync(B)) {
      throw new Error(`Cannot read contents of ${B}. Directory does not exist.`);
    }
    if (!ZK1.statSync(B).isDirectory()) {
      throw new Error(`Cannot read contents of ${B}, because it is not a directory.`);
    }
    let Q = Z => {
      return ZK1.readdirSync(Z).reduce((G, Y) => {
        let I = Mp1.join(Z, Y);
        if (ZK1.statSync(I).isDirectory()) {
          return G.concat(Q(I));
        }
        G.push(I);
        return G;
      }, []);
    };
    return Q(B).map(Z => Mp1.relative(B, Z));
  }
  Ga0.deepReadDirSync = FSQ;
}