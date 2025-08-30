$s0 => {
  Object.defineProperty($s0, "__esModule", {
    value: true
  });
  var Cs0 = j9();
  var Ds0 = EA();
  var Us0 = "RewriteFrames";
  var qyQ = (A = {}) => {
    let B = A.root;
    let Q = A.prefix || "app:///";
    let Z = A.iteratee || (I => {
      if (!I.filename) {
        return I;
      }
      let W = /^[a-zA-Z]:\\/.test(I.filename) || I.filename.includes("\\") && !I.filename.includes("/");
      let J = /^\//.test(I.filename);
      if (W || J) {
        let X = W ? I.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : I.filename;
        let F = B ? Ds0.relative(B, X) : Ds0.basename(X);
        I.filename = `${Q}${F}`;
      }
      return I;
    });
    function G(I) {
      try {
        return {
          ...I,
          exception: {
            ...I.exception,
            values: I.exception.values.map(W => ({
              ...W,
              ...(W.stacktrace && {
                stacktrace: Y(W.stacktrace)
              })
            }))
          }
        };
      } catch (W) {
        return I;
      }
    }
    function Y(I) {
      return {
        ...I,
        frames: I && I.frames && I.frames.map(W => Z(W))
      };
    }
    return {
      name: Us0,
      setupOnce() {},
      processEvent(I) {
        let W = I;
        if (I.exception && Array.isArray(I.exception.values)) {
          W = G(W);
        }
        return W;
      }
    };
  };
  var Es0 = Cs0.defineIntegration(qyQ);
  var NyQ = Cs0.convertIntegrationFnToClass(Us0, Es0);
  $s0.RewriteFrames = NyQ;
  $s0.rewriteFramesIntegration = Es0;
}