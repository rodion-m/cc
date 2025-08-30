iNA => {
  Object.defineProperty(iNA, "__esModule", {
    value: true
  });
  iNA.URL = iNA.DNS = undefined;
  iNA.default = PM9;
  var MM9 = g91();
  var OM9 = RM9(ge1());
  function RM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  function TM9(A) {
    A = unescape(encodeURIComponent(A));
    let B = [];
    for (let Q = 0; Q < A.length; ++Q) {
      B.push(A.charCodeAt(Q));
    }
    return B;
  }
  var lNA = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
  iNA.DNS = lNA;
  var pNA = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
  iNA.URL = pNA;
  function PM9(A, B, Q) {
    function Z(G, Y, I, W) {
      if (typeof G === "string") {
        G = TM9(G);
      }
      if (typeof Y === "string") {
        Y = OM9.default(Y);
      }
      if (Y?.length !== 16) {
        throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
      }
      let X = new Uint8Array(16 + G.length);
      X.set(Y);
      X.set(G, Y.length);
      X = Q(X);
      X[6] = X[6] & 15 | B;
      X[8] = X[8] & 63 | 128;
      if (I) {
        W = W || 0;
        for (let F = 0; F < 16; ++F) {
          I[W + F] = X[F];
        }
        return I;
      }
      return MM9.unsafeStringify(X);
    }
    try {
      Z.name = A;
    } catch (G) {}
    Z.DNS = lNA;
    Z.URL = pNA;
    return Z;
  }
}