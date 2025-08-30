(KV7, hwB) => {
  hwB.exports = Cw0;
  function Cw0(A, B) {
    if (typeof A === "string") {
      B = A;
      A = undefined;
    }
    var Q = [];
    function Z(Y) {
      if (typeof Y !== "string") {
        var I = G();
        if (Cw0.verbose) {
          console.log("codegen: " + I);
        }
        I = "return " + I;
        if (Y) {
          var W = Object.keys(Y);
          var J = new Array(W.length + 1);
          var X = new Array(W.length);
          var F = 0;
          while (F < W.length) {
            J[F] = W[F];
            X[F] = Y[W[F++]];
          }
          J[F] = I;
          return Function.apply(null, J).apply(null, X);
        }
        return Function(I)();
      }
      var V = new Array(arguments.length - 1);
      var K = 0;
      while (K < V.length) {
        V[K] = arguments[++K];
      }
      K = 0;
      Y = Y.replace(/%([%dfijs])/g, function H(z, D) {
        var C = V[K++];
        switch (D) {
          case "d":
          case "f":
            return String(Number(C));
          case "i":
            return String(Math.floor(C));
          case "j":
            return JSON.stringify(C);
          case "s":
            return String(C);
        }
        return "%";
      });
      if (K !== V.length) {
        throw Error("parameter count mismatch");
      }
      Q.push(Y);
      return Z;
    }
    function G(Y) {
      return `${"function " + (Y || B || "") + "(" + (A && A.join(",") || "")}){
  ${Q.join(`
  `)}
}`;
    }
    Z.toString = G;
    return Z;
  }
  Cw0.verbose = false;
}