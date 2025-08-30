A => {
  oy0(A, (B, Q) => {
    if (rH(A) && ["arguments", "caller", "callee"].indexOf(Q) !== -1) {
      return false;
    }
    let Z = A[Q];
    if (!rH(Z)) {
      return;
    }
    B.enumerable = false;
    if ("writable" in B) {
      B.writable = false;
      return;
    }
    if (!B.set) {
      B.set = () => {
        throw Error("Can not rewrite read-only method '" + Q + "'");
      };
    }
  });
}