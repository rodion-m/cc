(G17, he2) => {
  var MP6 = /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi;
  var ve2 = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g;
  var OP6 = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/;
  var RP6 = /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi;
  var TP6 = new Map([["n", `
`], ["r", "\r"], ["t", "\t"], ["b", "\b"], ["f", "\f"], ["v", ""], ["0", "\0"], ["\\", "\\"], ["e", ""], ["a", ""]]);
  function fe2(A) {
    let B = A[0] === "u";
    let Q = A[1] === "{";
    if (B && !Q && A.length === 5 || A[0] === "x" && A.length === 3) {
      return String.fromCharCode(parseInt(A.slice(1), 16));
    }
    if (B && Q) {
      return String.fromCodePoint(parseInt(A.slice(2, -1), 16));
    }
    return TP6.get(A) || A;
  }
  function PP6(A, B) {
    let Q = [];
    let Z = B.trim().split(/\s*,\s*/g);
    let G;
    for (let Y of Z) {
      let I = Number(Y);
      if (!Number.isNaN(I)) {
        Q.push(I);
      } else if (G = Y.match(OP6)) {
        Q.push(G[2].replace(RP6, (W, J, X) => J ? fe2(J) : X));
      } else {
        throw new Error(`Invalid Chalk template style argument: ${Y} (in style '${A}')`);
      }
    }
    return Q;
  }
  function SP6(A) {
    ve2.lastIndex = 0;
    let B = [];
    let Q;
    while ((Q = ve2.exec(A)) !== null) {
      let Z = Q[1];
      if (Q[2]) {
        let G = PP6(Z, Q[2]);
        B.push([Z].concat(G));
      } else {
        B.push([Z]);
      }
    }
    return B;
  }
  function be2(A, B) {
    let Q = {};
    for (let G of B) {
      for (let Y of G.styles) {
        Q[Y[0]] = G.inverse ? null : Y.slice(1);
      }
    }
    let Z = A;
    for (let [G, Y] of Object.entries(Q)) {
      if (!Array.isArray(Y)) {
        continue;
      }
      if (!(G in Z)) {
        throw new Error(`Unknown Chalk style: ${G}`);
      }
      Z = Y.length > 0 ? Z[G](...Y) : Z[G];
    }
    return Z;
  }
  he2.exports = (A, B) => {
    let Q = [];
    let Z = [];
    let G = [];
    B.replace(MP6, (Y, I, W, J, X, F) => {
      if (I) {
        G.push(fe2(I));
      } else if (J) {
        let V = G.join("");
        G = [];
        Z.push(Q.length === 0 ? V : be2(A, Q)(V));
        Q.push({
          inverse: W,
          styles: SP6(J)
        });
      } else if (X) {
        if (Q.length === 0) {
          throw new Error("Found extraneous } in Chalk template literal");
        }
        Z.push(be2(A, Q)(G.join("")));
        G = [];
        Q.pop();
      } else {
        G.push(F);
      }
    });
    Z.push(G.join(""));
    if (Q.length > 0) {
      let Y = `Chalk template literal is missing ${Q.length} closing bracket${Q.length === 1 ? "" : "s"} (\`}\`)`;
      throw new Error(Y);
    }
    return Z.join("");
  };
}