Ts0 => {
  Object.defineProperty(Ts0, "__esModule", {
    value: true
  });
  var SyQ = j9();
  var Rs0 = "Transaction";
  var jyQ = () => {
    return {
      name: Rs0,
      setupOnce() {},
      processEvent(A) {
        let B = kyQ(A);
        for (let Q = B.length - 1; Q >= 0; Q--) {
          let Z = B[Q];
          if (Z.in_app === true) {
            A.transaction = _yQ(Z);
            break;
          }
        }
        return A;
      }
    };
  };
  var yyQ = SyQ.convertIntegrationFnToClass(Rs0, jyQ);
  function kyQ(A) {
    let B = A.exception && A.exception.values && A.exception.values[0];
    return B && B.stacktrace && B.stacktrace.frames || [];
  }
  function _yQ(A) {
    if (A.module || A.function) {
      return `${A.module || "?"}/${A.function || "?"}`;
    } else {
      return "<unknown>";
    }
  }
  Ts0.Transaction = yyQ;
}