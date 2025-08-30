(R$8, yoA) => {
  var {
    addAbortListener: P34
  } = s4();
  var {
    RequestAbortedError: S34
  } = E8();
  var Bs = Symbol("kListener");
  var IL = Symbol("kSignal");
  function SoA(A) {
    if (A.abort) {
      A.abort(A[IL]?.reason);
    } else {
      A.reason = A[IL]?.reason ?? new S34();
    }
    joA(A);
  }
  function j34(A, B) {
    A.reason = null;
    A[IL] = null;
    A[Bs] = null;
    if (!B) {
      return;
    }
    if (B.aborted) {
      SoA(A);
      return;
    }
    A[IL] = B;
    A[Bs] = () => {
      SoA(A);
    };
    P34(A[IL], A[Bs]);
  }
  function joA(A) {
    if (!A[IL]) {
      return;
    }
    if ("removeEventListener" in A[IL]) {
      A[IL].removeEventListener("abort", A[Bs]);
    } else {
      A[IL].removeListener("abort", A[Bs]);
    }
    A[IL] = null;
    A[Bs] = null;
  }
  yoA.exports = {
    addSignal: j34,
    removeSignal: joA
  };
}