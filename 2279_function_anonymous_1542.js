(ri8, Yp2) => {
  var {
    utf8Encode: XD6,
    utf8DecodeWithoutBOM: el2
  } = cS1();
  var {
    percentDecodeBytes: Ap2,
    utf8PercentEncodeString: Bp2,
    isURLEncodedPercentEncode: Qp2
  } = lS1();
  function Zp2(A) {
    return A.codePointAt(0);
  }
  function FD6(A) {
    let B = HD6(A, Zp2("&"));
    let Q = [];
    for (let Z of B) {
      if (Z.length === 0) {
        continue;
      }
      let G;
      let Y;
      let I = Z.indexOf(Zp2("="));
      if (I >= 0) {
        G = Z.slice(0, I);
        Y = Z.slice(I + 1);
      } else {
        G = Z;
        Y = new Uint8Array(0);
      }
      G = Gp2(G, 43, 32);
      Y = Gp2(Y, 43, 32);
      let W = el2(Ap2(G));
      let J = el2(Ap2(Y));
      Q.push([W, J]);
    }
    return Q;
  }
  function VD6(A) {
    return FD6(XD6(A));
  }
  function KD6(A) {
    let B = "";
    for (let [Q, Z] of A.entries()) {
      let G = Bp2(Z[0], Qp2, true);
      let Y = Bp2(Z[1], Qp2, true);
      if (Q !== 0) {
        B += "&";
      }
      B += `${G}=${Y}`;
    }
    return B;
  }
  function HD6(A, B) {
    let Q = [];
    let Z = 0;
    let G = A.indexOf(B);
    while (G >= 0) {
      Q.push(A.slice(Z, G));
      Z = G + 1;
      G = A.indexOf(B, Z);
    }
    if (Z !== A.length) {
      Q.push(A.slice(Z));
    }
    return Q;
  }
  function Gp2(A, B, Q) {
    let Z = A.indexOf(B);
    while (Z >= 0) {
      A[Z] = Q;
      Z = A.indexOf(B, Z + 1);
    }
    return A;
  }
  Yp2.exports = {
    parseUrlencodedString: VD6,
    serializeUrlencoded: KD6
  };
}