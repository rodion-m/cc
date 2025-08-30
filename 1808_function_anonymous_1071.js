(M$8, OoA) => {
  var N34 = X1("node:assert");
  var {
    ResponseStatusCodeError: qoA
  } = E8();
  var {
    chunksDecode: NoA
  } = h90();
  async function L34({
    callback: A,
    body: B,
    contentType: Q,
    statusCode: Z,
    statusMessage: G,
    headers: Y
  }) {
    N34(B);
    let I = [];
    let W = 0;
    try {
      for await (let V of B) {
        I.push(V);
        W += V.length;
        if (W > 131072) {
          I = [];
          W = 0;
          break;
        }
      }
    } catch {
      I = [];
      W = 0;
    }
    let J = `Response status code ${Z}${G ? `: ${G}` : ""}`;
    if (Z === 204 || !Q || !W) {
      queueMicrotask(() => A(new qoA(J, Z, Y)));
      return;
    }
    let X = Error.stackTraceLimit;
    Error.stackTraceLimit = 0;
    let F;
    try {
      if (LoA(Q)) {
        F = JSON.parse(NoA(I, W));
      } else if (MoA(Q)) {
        F = NoA(I, W);
      }
    } catch {} finally {
      Error.stackTraceLimit = X;
    }
    queueMicrotask(() => A(new qoA(J, Z, Y, F)));
  }
  var LoA = A => {
    return A.length > 15 && A[11] === "/" && A[0] === "a" && A[1] === "p" && A[2] === "p" && A[3] === "l" && A[4] === "i" && A[5] === "c" && A[6] === "a" && A[7] === "t" && A[8] === "i" && A[9] === "o" && A[10] === "n" && A[12] === "j" && A[13] === "s" && A[14] === "o" && A[15] === "n";
  };
  var MoA = A => {
    return A.length > 4 && A[4] === "/" && A[0] === "t" && A[1] === "e" && A[2] === "x" && A[3] === "t";
  };
  OoA.exports = {
    getResolveErrorBodyCallback: L34,
    isContentTypeApplicationJson: LoA,
    isContentTypeText: MoA
  };
}