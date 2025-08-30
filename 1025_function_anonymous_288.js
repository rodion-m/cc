tn0 => {
  Object.defineProperty(tn0, "__esModule", {
    value: true
  });
  var rn0 = X1("path");
  var bPQ = EA();
  function on0(A) {
    return A.replace(/^[A-Z]:/, "").replace(/\\/g, "/");
  }
  function fPQ(A = process.argv[1] ? bPQ.dirname(process.argv[1]) : process.cwd(), B = rn0.sep === "\\") {
    let Q = B ? on0(A) : A;
    return Z => {
      if (!Z) {
        return;
      }
      let G = B ? on0(Z) : Z;
      let {
        dir: Y,
        base: I,
        ext: W
      } = rn0.posix.parse(G);
      if (W === ".js" || W === ".mjs" || W === ".cjs") {
        I = I.slice(0, W.length * -1);
      }
      if (!Y) {
        Y = ".";
      }
      let J = Y.lastIndexOf("/node_modules");
      if (J > -1) {
        return `${Y.slice(J + 14).replace(/\//g, ".")}:${I}`;
      }
      if (Y.startsWith(Q)) {
        let X = Y.slice(Q.length + 1).replace(/\//g, ".");
        if (X) {
          X += ":";
        }
        X += I;
        return X;
      }
      return I;
    };
  }
  tn0.createGetModuleFromFilename = fPQ;
}