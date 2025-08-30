OLB => {
  Object.defineProperty(OLB, "__esModule", {
    value: true
  });
  OLB.minDeadline = nZ5;
  OLB.getDeadlineTimeoutString = sZ5;
  OLB.getRelativeTimeout = oZ5;
  OLB.deadlineToString = tZ5;
  OLB.formatDateDifference = eZ5;
  function nZ5(...A) {
    let B = Infinity;
    for (let Q of A) {
      let Z = Q instanceof Date ? Q.getTime() : Q;
      if (Z < B) {
        B = Z;
      }
    }
    return B;
  }
  var aZ5 = [["m", 1], ["S", 1000], ["M", 60000], ["H", 3600000]];
  function sZ5(A) {
    let B = new Date().getTime();
    if (A instanceof Date) {
      A = A.getTime();
    }
    let Q = Math.max(A - B, 0);
    for (let [Z, G] of aZ5) {
      let Y = Q / G;
      if (Y < 100000000) {
        return String(Math.ceil(Y)) + Z;
      }
    }
    throw new Error("Deadline is too far in the future");
  }
  var rZ5 = 2147483647;
  function oZ5(A) {
    let B = A instanceof Date ? A.getTime() : A;
    let Q = new Date().getTime();
    let Z = B - Q;
    if (Z < 0) {
      return 0;
    } else if (Z > rZ5) {
      return Infinity;
    } else {
      return Z;
    }
  }
  function tZ5(A) {
    if (A instanceof Date) {
      return A.toISOString();
    } else {
      let B = new Date(A);
      if (Number.isNaN(B.getTime())) {
        return "" + A;
      } else {
        return B.toISOString();
      }
    }
  }
  function eZ5(A, B) {
    return ((B.getTime() - A.getTime()) / 1000).toFixed(3) + "s";
  }
}