dDB => {
  var G$0 = dDB;
  G$0.length = function A(B) {
    var Q = 0;
    var Z = 0;
    for (var G = 0; G < B.length; ++G) {
      Z = B.charCodeAt(G);
      if (Z < 128) {
        Q += 1;
      } else if (Z < 2048) {
        Q += 2;
      } else if ((Z & 64512) === 55296 && (B.charCodeAt(G + 1) & 64512) === 56320) {
        ++G;
        Q += 4;
      } else {
        Q += 3;
      }
    }
    return Q;
  };
  G$0.read = function A(B, Q, Z) {
    var G = Z - Q;
    if (G < 1) {
      return "";
    }
    var Y = null;
    var I = [];
    var W = 0;
    var J;
    while (Q < Z) {
      J = B[Q++];
      if (J < 128) {
        I[W++] = J;
      } else if (J > 191 && J < 224) {
        I[W++] = (J & 31) << 6 | B[Q++] & 63;
      } else if (J > 239 && J < 365) {
        J = ((J & 7) << 18 | (B[Q++] & 63) << 12 | (B[Q++] & 63) << 6 | B[Q++] & 63) - 65536;
        I[W++] = 55296 + (J >> 10);
        I[W++] = 56320 + (J & 1023);
      } else {
        I[W++] = (J & 15) << 12 | (B[Q++] & 63) << 6 | B[Q++] & 63;
      }
      if (W > 8191) {
        (Y ||= []).push(String.fromCharCode.apply(String, I));
        W = 0;
      }
    }
    if (Y) {
      if (W) {
        Y.push(String.fromCharCode.apply(String, I.slice(0, W)));
      }
      return Y.join("");
    }
    return String.fromCharCode.apply(String, I.slice(0, W));
  };
  G$0.write = function A(B, Q, Z) {
    var G = Z;
    var Y;
    var I;
    for (var W = 0; W < B.length; ++W) {
      Y = B.charCodeAt(W);
      if (Y < 128) {
        Q[Z++] = Y;
      } else if (Y < 2048) {
        Q[Z++] = Y >> 6 | 192;
        Q[Z++] = Y & 63 | 128;
      } else if ((Y & 64512) === 55296 && ((I = B.charCodeAt(W + 1)) & 64512) === 56320) {
        Y = 65536 + ((Y & 1023) << 10) + (I & 1023);
        ++W;
        Q[Z++] = Y >> 18 | 240;
        Q[Z++] = Y >> 12 & 63 | 128;
        Q[Z++] = Y >> 6 & 63 | 128;
        Q[Z++] = Y & 63 | 128;
      } else {
        Q[Z++] = Y >> 12 | 224;
        Q[Z++] = Y >> 6 & 63 | 128;
        Q[Z++] = Y & 63 | 128;
      }
    }
    return Z - G;
  };
}