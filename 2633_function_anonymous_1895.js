jDB => {
  var wx1 = jDB;
  wx1.length = function A(B) {
    var Q = B.length;
    if (!Q) {
      return 0;
    }
    var Z = 0;
    while (--Q % 4 > 1 && B.charAt(Q) === "=") {
      ++Z;
    }
    return Math.ceil(B.length * 3) / 4 - Z;
  };
  var G11 = new Array(64);
  var SDB = new Array(123);
  for (BE = 0; BE < 64;) {
    SDB[G11[BE] = BE < 26 ? BE + 65 : BE < 52 ? BE + 71 : BE < 62 ? BE - 4 : BE - 59 | 43] = BE++;
  }
  var BE;
  wx1.encode = function A(B, Q, Z) {
    var G = null;
    var Y = [];
    var I = 0;
    var W = 0;
    var J;
    while (Q < Z) {
      var X = B[Q++];
      switch (W) {
        case 0:
          Y[I++] = G11[X >> 2];
          J = (X & 3) << 4;
          W = 1;
          break;
        case 1:
          Y[I++] = G11[J | X >> 4];
          J = (X & 15) << 2;
          W = 2;
          break;
        case 2:
          Y[I++] = G11[J | X >> 6];
          Y[I++] = G11[X & 63];
          W = 0;
          break;
      }
      if (I > 8191) {
        (G ||= []).push(String.fromCharCode.apply(String, Y));
        I = 0;
      }
    }
    if (W) {
      Y[I++] = G11[J];
      Y[I++] = 61;
      if (W === 1) {
        Y[I++] = 61;
      }
    }
    if (G) {
      if (I) {
        G.push(String.fromCharCode.apply(String, Y.slice(0, I)));
      }
      return G.join("");
    }
    return String.fromCharCode.apply(String, Y.slice(0, I));
  };
  var PDB = "invalid encoding";
  wx1.decode = function A(B, Q, Z) {
    var G = Z;
    var Y = 0;
    var I;
    for (var W = 0; W < B.length;) {
      var J = B.charCodeAt(W++);
      if (J === 61 && Y > 1) {
        break;
      }
      if ((J = SDB[J]) === undefined) {
        throw Error(PDB);
      }
      switch (Y) {
        case 0:
          I = J;
          Y = 1;
          break;
        case 1:
          Q[Z++] = I << 2 | (J & 48) >> 4;
          I = J;
          Y = 2;
          break;
        case 2:
          Q[Z++] = (I & 15) << 4 | (J & 60) >> 2;
          I = J;
          Y = 3;
          break;
        case 3:
          Q[Z++] = (I & 3) << 6 | J;
          Y = 0;
          break;
      }
    }
    if (Y === 1) {
      throw Error(PDB);
    }
    return Z - G;
  };
  wx1.test = function A(B) {
    return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(B);
  };
}