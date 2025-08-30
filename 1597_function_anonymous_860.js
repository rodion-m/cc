EqA => {
  Object.defineProperty(EqA, "__esModule", {
    value: true
  });
  EqA.getHomeDir = undefined;
  var cq9 = X1("os");
  var lq9 = X1("path");
  var Me1 = {};
  var pq9 = () => {
    if (process && process.geteuid) {
      return `${process.geteuid()}`;
    }
    return "DEFAULT";
  };
  var iq9 = () => {
    let {
      HOME: A,
      USERPROFILE: B,
      HOMEPATH: Q,
      HOMEDRIVE: Z = `C:${lq9.sep}`
    } = process.env;
    if (A) {
      return A;
    }
    if (B) {
      return B;
    }
    if (Q) {
      return `${Z}${Q}`;
    }
    let G = pq9();
    if (!Me1[G]) {
      Me1[G] = cq9.homedir();
    }
    return Me1[G];
  };
  EqA.getHomeDir = iq9;
}