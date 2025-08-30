MUB => {
  Object.defineProperty(MUB, "__esModule", {
    value: true
  });
  MUB.parseRetryAfterToMills = MUB.isExportRetryable = undefined;
  function VQ5(A) {
    return [429, 502, 503, 504].includes(A);
  }
  MUB.isExportRetryable = VQ5;
  function KQ5(A) {
    if (A == null) {
      return;
    }
    let B = Number.parseInt(A, 10);
    if (Number.isInteger(B)) {
      if (B > 0) {
        return B * 1000;
      } else {
        return -1;
      }
    }
    let Q = new Date(A).getTime() - Date.now();
    if (Q >= 0) {
      return Q;
    }
    return 0;
  }
  MUB.parseRetryAfterToMills = KQ5;
}