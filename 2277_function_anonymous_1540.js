(si8, hl2) => {
  var {
    isASCIIHex: kl2
  } = vF0();
  var {
    utf8Encode: _l2
  } = cS1();
  function e6(A) {
    return A.codePointAt(0);
  }
  function Hz6(A) {
    let B = A.toString(16).toUpperCase();
    if (B.length === 1) {
      B = `0${B}`;
    }
    return `%${B}`;
  }
  function xl2(A) {
    let B = new Uint8Array(A.byteLength);
    let Q = 0;
    for (let Z = 0; Z < A.byteLength; ++Z) {
      let G = A[Z];
      if (G !== 37) {
        B[Q++] = G;
      } else if (G === 37 && (!kl2(A[Z + 1]) || !kl2(A[Z + 2]))) {
        B[Q++] = G;
      } else {
        let Y = parseInt(String.fromCodePoint(A[Z + 1], A[Z + 2]), 16);
        B[Q++] = Y;
        Z += 2;
      }
    }
    return B.slice(0, Q);
  }
  function zz6(A) {
    let B = _l2(A);
    return xl2(B);
  }
  function bF0(A) {
    return A <= 31 || A > 126;
  }
  var Dz6 = new Set([e6(" "), e6("\""), e6("<"), e6(">"), e6("`")]);
  function Cz6(A) {
    return bF0(A) || Dz6.has(A);
  }
  var Uz6 = new Set([e6(" "), e6("\""), e6("#"), e6("<"), e6(">")]);
  function fF0(A) {
    return bF0(A) || Uz6.has(A);
  }
  function Ez6(A) {
    return fF0(A) || A === e6("'");
  }
  var $z6 = new Set([e6("?"), e6("`"), e6("{"), e6("}"), e6("^")]);
  function vl2(A) {
    return fF0(A) || $z6.has(A);
  }
  var wz6 = new Set([e6("/"), e6(":"), e6(";"), e6("="), e6("@"), e6("["), e6("\\"), e6("]"), e6("|")]);
  function bl2(A) {
    return vl2(A) || wz6.has(A);
  }
  var qz6 = new Set([e6("$"), e6("%"), e6("&"), e6("+"), e6(",")]);
  function Nz6(A) {
    return bl2(A) || qz6.has(A);
  }
  var Lz6 = new Set([e6("!"), e6("'"), e6("("), e6(")"), e6("~")]);
  function Mz6(A) {
    return Nz6(A) || Lz6.has(A);
  }
  function fl2(A, B) {
    let Q = _l2(A);
    let Z = "";
    for (let G of Q) {
      if (!B(G)) {
        Z += String.fromCharCode(G);
      } else {
        Z += Hz6(G);
      }
    }
    return Z;
  }
  function Oz6(A, B) {
    return fl2(String.fromCodePoint(A), B);
  }
  function Rz6(A, B, Q = false) {
    let Z = "";
    for (let G of A) {
      if (Q && G === " ") {
        Z += "+";
      } else {
        Z += fl2(G, B);
      }
    }
    return Z;
  }
  hl2.exports = {
    isC0ControlPercentEncode: bF0,
    isFragmentPercentEncode: Cz6,
    isQueryPercentEncode: fF0,
    isSpecialQueryPercentEncode: Ez6,
    isPathPercentEncode: vl2,
    isUserinfoPercentEncode: bl2,
    isURLEncodedPercentEncode: Mz6,
    percentDecodeString: zz6,
    percentDecodeBytes: xl2,
    utf8PercentEncodeString: Rz6,
    utf8PercentEncodeCodePoint: Oz6
  };
}