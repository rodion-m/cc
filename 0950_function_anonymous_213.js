id0 => {
  Object.defineProperty(id0, "__esModule", {
    value: true
  });
  function QUQ(A, B) {
    let Q = B && YUQ(B) ? B.getClient() : B;
    let Z = Q && Q.getDsn();
    let G = Q && Q.getOptions().tunnel;
    return GUQ(A, Z) || ZUQ(A, G);
  }
  function ZUQ(A, B) {
    if (!B) {
      return false;
    }
    return pd0(A) === pd0(B);
  }
  function GUQ(A, B) {
    if (B) {
      return A.includes(B.host);
    } else {
      return false;
    }
  }
  function pd0(A) {
    if (A[A.length - 1] === "/") {
      return A.slice(0, -1);
    } else {
      return A;
    }
  }
  function YUQ(A) {
    return A.getClient !== undefined;
  }
  id0.isSentryRequestUrl = QUQ;
}