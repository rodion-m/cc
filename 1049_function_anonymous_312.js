ms0 => {
  Object.defineProperty(ms0, "__esModule", {
    value: true
  });
  var fs0 = j9();
  var yp1 = EA();
  var jp1 = yp1.GLOBAL_OBJ;
  var syQ = 7;
  var hs0 = "ContextLines";
  var ryQ = (A = {}) => {
    let B = A.frameContextLines ?? syQ;
    return {
      name: hs0,
      setupOnce() {},
      processEvent(Q) {
        return tyQ(Q, B);
      }
    };
  };
  var gs0 = fs0.defineIntegration(ryQ);
  var oyQ = fs0.convertIntegrationFnToClass(hs0, gs0);
  function tyQ(A, B) {
    let Q = jp1.document;
    let Z = jp1.location && yp1.stripUrlQueryAndFragment(jp1.location.href);
    if (!Q || !Z) {
      return A;
    }
    let G = A.exception && A.exception.values;
    if (!G || !G.length) {
      return A;
    }
    let Y = Q.documentElement.innerHTML;
    if (!Y) {
      return A;
    }
    let I = ["<!DOCTYPE html>", "<html>", ...Y.split(`
`), "</html>"];
    G.forEach(W => {
      let J = W.stacktrace;
      if (J && J.frames) {
        J.frames = J.frames.map(X => us0(X, I, Z, B));
      }
    });
    return A;
  }
  function us0(A, B, Q, Z) {
    if (A.filename !== Q || !A.lineno || !B.length) {
      return A;
    }
    yp1.addContextToFrame(B, A, Z);
    return A;
  }
  ms0.ContextLines = oyQ;
  ms0.applySourceContextToFrame = us0;
  ms0.contextLinesIntegration = gs0;
}