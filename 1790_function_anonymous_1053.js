(I$8, $sA) => {
  var {
    isUSVString: DsA,
    bufferToLowerCasedHeaderName: m64
  } = s4();
  var {
    utf8DecodeBytes: d64
  } = $z();
  var {
    HTTP_TOKEN_CODEPOINTS: c64,
    isomorphicDecode: CsA
  } = gK();
  var {
    isFileLike: l64
  } = aQ0();
  var {
    makeEntry: p64
  } = t41();
  var r$1 = X1("node:assert");
  var {
    File: i64
  } = X1("node:buffer");
  var n64 = globalThis.File ?? i64;
  var a64 = Buffer.from("form-data; name=\"");
  var UsA = Buffer.from("; filename");
  var s64 = Buffer.from("--");
  var r64 = Buffer.from(`--\r
`);
  function o64(A) {
    for (let B = 0; B < A.length; ++B) {
      if ((A.charCodeAt(B) & -128) !== 0) {
        return false;
      }
    }
    return true;
  }
  function t64(A) {
    let B = A.length;
    if (B < 27 || B > 70) {
      return false;
    }
    for (let Q = 0; Q < B; ++Q) {
      let Z = A.charCodeAt(Q);
      if ((!(Z >= 48) || !(Z <= 57)) && (!(Z >= 65) || !(Z <= 90)) && (!(Z >= 97) || !(Z <= 122)) && Z !== 39 && Z !== 45 && Z !== 95) {
        return false;
      }
    }
    return true;
  }
  function e64(A, B) {
    r$1(B !== "failure" && B.essence === "multipart/form-data");
    let Q = B.parameters.get("boundary");
    if (Q === undefined) {
      return "failure";
    }
    let Z = Buffer.from(`--${Q}`, "utf8");
    let G = [];
    let Y = {
      position: 0
    };
    while (A[Y.position] === 13 && A[Y.position + 1] === 10) {
      Y.position += 2;
    }
    let I = A.length;
    while (A[I - 1] === 10 && A[I - 2] === 13) {
      I -= 2;
    }
    if (I !== A.length) {
      A = A.subarray(0, I);
    }
    while (true) {
      if (A.subarray(Y.position, Y.position + Z.length).equals(Z)) {
        Y.position += Z.length;
      } else {
        return "failure";
      }
      if (Y.position === A.length - 2 && o$1(A, s64, Y) || Y.position === A.length - 4 && o$1(A, r64, Y)) {
        return G;
      }
      if (A[Y.position] !== 13 || A[Y.position + 1] !== 10) {
        return "failure";
      }
      Y.position += 2;
      let W = A54(A, Y);
      if (W === "failure") {
        return "failure";
      }
      let {
        name: J,
        filename: X,
        contentType: F,
        encoding: V
      } = W;
      Y.position += 2;
      let K;
      {
        let z = A.indexOf(Z.subarray(2), Y.position);
        if (z === -1) {
          return "failure";
        }
        K = A.subarray(Y.position, z - 4);
        Y.position += K.length;
        if (V === "base64") {
          K = Buffer.from(K.toString(), "base64");
        }
      }
      if (A[Y.position] !== 13 || A[Y.position + 1] !== 10) {
        return "failure";
      } else {
        Y.position += 2;
      }
      let H;
      if (X !== null) {
        F ??= "text/plain";
        if (!o64(F)) {
          F = "";
        }
        H = new n64([K], X, {
          type: F
        });
      } else {
        H = d64(Buffer.from(K));
      }
      r$1(DsA(J));
      r$1(typeof H === "string" && DsA(H) || l64(H));
      G.push(p64(J, H, X));
    }
  }
  function A54(A, B) {
    let Q = null;
    let Z = null;
    let G = null;
    let Y = null;
    while (true) {
      if (A[B.position] === 13 && A[B.position + 1] === 10) {
        if (Q === null) {
          return "failure";
        }
        return {
          name: Q,
          filename: Z,
          contentType: G,
          encoding: Y
        };
      }
      let I = ma(W => W !== 10 && W !== 13 && W !== 58, A, B);
      I = rQ0(I, true, true, W => W === 9 || W === 32);
      if (!c64.test(I.toString())) {
        return "failure";
      }
      if (A[B.position] !== 58) {
        return "failure";
      }
      B.position++;
      ma(W => W === 32 || W === 9, A, B);
      switch (m64(I)) {
        case "content-disposition":
          {
            Q = Z = null;
            if (!o$1(A, a64, B)) {
              return "failure";
            }
            B.position += 17;
            Q = EsA(A, B);
            if (Q === null) {
              return "failure";
            }
            if (o$1(A, UsA, B)) {
              let W = B.position + UsA.length;
              if (A[W] === 42) {
                B.position += 1;
                W += 1;
              }
              if (A[W] !== 61 || A[W + 1] !== 34) {
                return "failure";
              }
              B.position += 12;
              Z = EsA(A, B);
              if (Z === null) {
                return "failure";
              }
            }
            break;
          }
        case "content-type":
          {
            let W = ma(J => J !== 10 && J !== 13, A, B);
            W = rQ0(W, false, true, J => J === 9 || J === 32);
            G = CsA(W);
            break;
          }
        case "content-transfer-encoding":
          {
            let W = ma(J => J !== 10 && J !== 13, A, B);
            W = rQ0(W, false, true, J => J === 9 || J === 32);
            Y = CsA(W);
            break;
          }
        default:
          ma(W => W !== 10 && W !== 13, A, B);
      }
      if (A[B.position] !== 13 && A[B.position + 1] !== 10) {
        return "failure";
      } else {
        B.position += 2;
      }
    }
  }
  function EsA(A, B) {
    r$1(A[B.position - 1] === 34);
    let Q = ma(Z => Z !== 10 && Z !== 13 && Z !== 34, A, B);
    if (A[B.position] !== 34) {
      return null;
    } else {
      B.position++;
    }
    Q = new TextDecoder().decode(Q).replace(/%0A/ig, `
`).replace(/%0D/ig, "\r").replace(/%22/g, "\"");
    return Q;
  }
  function ma(A, B, Q) {
    let Z = Q.position;
    while (Z < B.length && A(B[Z])) {
      ++Z;
    }
    return B.subarray(Q.position, Q.position = Z);
  }
  function rQ0(A, B, Q, Z) {
    let G = 0;
    let Y = A.length - 1;
    if (B) {
      while (G < A.length && Z(A[G])) {
        G++;
      }
    }
    if (Q) {
      while (Y > 0 && Z(A[Y])) {
        Y--;
      }
    }
    if (G === 0 && Y === A.length - 1) {
      return A;
    } else {
      return A.subarray(G, Y + 1);
    }
  }
  function o$1(A, B, Q) {
    if (A.length < B.length) {
      return false;
    }
    for (let Z = 0; Z < B.length; Z++) {
      if (B[Z] !== A[Q.position + Z]) {
        return false;
      }
    }
    return true;
  }
  $sA.exports = {
    multipartFormDataParser: e64,
    validateBoundary: t64
  };
}