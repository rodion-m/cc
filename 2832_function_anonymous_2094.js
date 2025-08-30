(oL7, hSB) => {
  var m3 = _4();
  b5();
  Rv();
  var n2 = hSB.exports = m3.asn1 = m3.asn1 || {};
  n2.Class = {
    UNIVERSAL: 0,
    APPLICATION: 64,
    CONTEXT_SPECIFIC: 128,
    PRIVATE: 192
  };
  n2.Type = {
    NONE: 0,
    BOOLEAN: 1,
    INTEGER: 2,
    BITSTRING: 3,
    OCTETSTRING: 4,
    NULL: 5,
    OID: 6,
    ODESC: 7,
    EXTERNAL: 8,
    REAL: 9,
    ENUMERATED: 10,
    EMBEDDED: 11,
    UTF8: 12,
    ROID: 13,
    SEQUENCE: 16,
    SET: 17,
    PRINTABLESTRING: 19,
    IA5STRING: 22,
    UTCTIME: 23,
    GENERALIZEDTIME: 24,
    BMPSTRING: 30
  };
  n2.create = function (A, B, Q, Z, G) {
    if (m3.util.isArray(Z)) {
      var Y = [];
      for (var I = 0; I < Z.length; ++I) {
        if (Z[I] !== undefined) {
          Y.push(Z[I]);
        }
      }
      Z = Y;
    }
    var W = {
      tagClass: A,
      type: B,
      constructed: Q,
      composed: Q || m3.util.isArray(Z),
      value: Z
    };
    if (G && "bitStringContents" in G) {
      W.bitStringContents = G.bitStringContents;
      W.original = n2.copy(W);
    }
    return W;
  };
  n2.copy = function (A, B) {
    var Q;
    if (m3.util.isArray(A)) {
      Q = [];
      for (var Z = 0; Z < A.length; ++Z) {
        Q.push(n2.copy(A[Z], B));
      }
      return Q;
    }
    if (typeof A === "string") {
      return A;
    }
    Q = {
      tagClass: A.tagClass,
      type: A.type,
      constructed: A.constructed,
      composed: A.composed,
      value: n2.copy(A.value, B)
    };
    if (B && !B.excludeBitStringContents) {
      Q.bitStringContents = A.bitStringContents;
    }
    return Q;
  };
  n2.equals = function (A, B, Q) {
    if (m3.util.isArray(A)) {
      if (!m3.util.isArray(B)) {
        return false;
      }
      if (A.length !== B.length) {
        return false;
      }
      for (var Z = 0; Z < A.length; ++Z) {
        if (!n2.equals(A[Z], B[Z])) {
          return false;
        }
      }
      return true;
    }
    if (typeof A !== typeof B) {
      return false;
    }
    if (typeof A === "string") {
      return A === B;
    }
    var G = A.tagClass === B.tagClass && A.type === B.type && A.constructed === B.constructed && A.composed === B.composed && n2.equals(A.value, B.value);
    if (Q && Q.includeBitStringContents) {
      G = G && A.bitStringContents === B.bitStringContents;
    }
    return G;
  };
  n2.getBerValueLength = function (A) {
    var B = A.getByte();
    if (B === 128) {
      return;
    }
    var Q;
    var Z = B & 128;
    if (!Z) {
      Q = B;
    } else {
      Q = A.getInt((B & 127) << 3);
    }
    return Q;
  };
  function dY1(A, B, Q) {
    if (Q > B) {
      var Z = new Error("Too few bytes to parse DER.");
      Z.available = A.length();
      Z.remaining = B;
      Z.requested = Q;
      throw Z;
    }
  }
  function cV5(A, B) {
    var Q = A.getByte();
    B--;
    if (Q === 128) {
      return;
    }
    var Z;
    var G = Q & 128;
    if (!G) {
      Z = Q;
    } else {
      var Y = Q & 127;
      dY1(A, B, Y);
      Z = A.getInt(Y << 3);
    }
    if (Z < 0) {
      throw new Error("Negative length: " + Z);
    }
    return Z;
  }
  n2.fromDer = function (A, B = {
    strict: true,
    parseAllBytes: true,
    decodeBitStrings: true
  }) {
    if (typeof B === "boolean") {
      B = {
        strict: B,
        parseAllBytes: true,
        decodeBitStrings: true
      };
    }
    if (!("strict" in B)) {
      B.strict = true;
    }
    if (!("parseAllBytes" in B)) {
      B.parseAllBytes = true;
    }
    if (!("decodeBitStrings" in B)) {
      B.decodeBitStrings = true;
    }
    if (typeof A === "string") {
      A = m3.util.createBuffer(A);
    }
    var Q = A.length();
    var Z = xb1(A, A.length(), 0, B);
    if (B.parseAllBytes && A.length() !== 0) {
      var G = new Error("Unparsed DER bytes remain after ASN.1 parsing.");
      G.byteCount = Q;
      G.remaining = A.length();
      throw G;
    }
    return Z;
  };
  function xb1(A, B, Q, Z) {
    var G;
    dY1(A, B, 2);
    var Y = A.getByte();
    B--;
    var I = Y & 192;
    var W = Y & 31;
    G = A.length();
    var J = cV5(A, B);
    B -= G - A.length();
    if (J !== undefined && J > B) {
      if (Z.strict) {
        var X = new Error("Too few bytes to read ASN.1 value.");
        X.available = A.length();
        X.remaining = B;
        X.requested = J;
        throw X;
      }
      J = B;
    }
    var F;
    var V;
    var K = (Y & 32) === 32;
    if (K) {
      F = [];
      if (J === undefined) {
        while (true) {
          dY1(A, B, 2);
          if (A.bytes(2) === String.fromCharCode(0, 0)) {
            A.getBytes(2);
            B -= 2;
            break;
          }
          G = A.length();
          F.push(xb1(A, B, Q + 1, Z));
          B -= G - A.length();
        }
      } else {
        while (J > 0) {
          G = A.length();
          F.push(xb1(A, J, Q + 1, Z));
          B -= G - A.length();
          J -= G - A.length();
        }
      }
    }
    if (F === undefined && I === n2.Class.UNIVERSAL && W === n2.Type.BITSTRING) {
      V = A.bytes(J);
    }
    if (F === undefined && Z.decodeBitStrings && I === n2.Class.UNIVERSAL && W === n2.Type.BITSTRING && J > 1) {
      var H = A.read;
      var z = B;
      var D = 0;
      if (W === n2.Type.BITSTRING) {
        dY1(A, B, 1);
        D = A.getByte();
        B--;
      }
      if (D === 0) {
        try {
          G = A.length();
          var C = {
            strict: true,
            decodeBitStrings: true
          };
          var w = xb1(A, B, Q + 1, C);
          var L = G - A.length();
          B -= L;
          if (W == n2.Type.BITSTRING) {
            L++;
          }
          var N = w.tagClass;
          if (L === J && (N === n2.Class.UNIVERSAL || N === n2.Class.CONTEXT_SPECIFIC)) {
            F = [w];
          }
        } catch (M) {}
      }
      if (F === undefined) {
        A.read = H;
        B = z;
      }
    }
    if (F === undefined) {
      if (J === undefined) {
        if (Z.strict) {
          throw new Error("Non-constructed ASN.1 object of indefinite length.");
        }
        J = B;
      }
      if (W === n2.Type.BMPSTRING) {
        F = "";
        for (; J > 0; J -= 2) {
          dY1(A, B, 2);
          F += String.fromCharCode(A.getInt16());
          B -= 2;
        }
      } else {
        F = A.getBytes(J);
        B -= J;
      }
    }
    var T = V === undefined ? null : {
      bitStringContents: V
    };
    return n2.create(I, W, K, F, T);
  }
  n2.toDer = function (A) {
    var B = m3.util.createBuffer();
    var Q = A.tagClass | A.type;
    var Z = m3.util.createBuffer();
    var G = false;
    if ("bitStringContents" in A) {
      G = true;
      if (A.original) {
        G = n2.equals(A, A.original);
      }
    }
    if (G) {
      Z.putBytes(A.bitStringContents);
    } else if (A.composed) {
      if (A.constructed) {
        Q |= 32;
      } else {
        Z.putByte(0);
      }
      for (var Y = 0; Y < A.value.length; ++Y) {
        if (A.value[Y] !== undefined) {
          Z.putBuffer(n2.toDer(A.value[Y]));
        }
      }
    } else if (A.type === n2.Type.BMPSTRING) {
      for (var Y = 0; Y < A.value.length; ++Y) {
        Z.putInt16(A.value.charCodeAt(Y));
      }
    } else if (A.type === n2.Type.INTEGER && A.value.length > 1 && (A.value.charCodeAt(0) === 0 && (A.value.charCodeAt(1) & 128) === 0 || A.value.charCodeAt(0) === 255 && (A.value.charCodeAt(1) & 128) === 128)) {
      Z.putBytes(A.value.substr(1));
    } else {
      Z.putBytes(A.value);
    }
    B.putByte(Q);
    if (Z.length() <= 127) {
      B.putByte(Z.length() & 127);
    } else {
      var I = Z.length();
      var W = "";
      do {
        W += String.fromCharCode(I & 255);
        I = I >>> 8;
      } while (I > 0);
      B.putByte(W.length | 128);
      for (var Y = W.length - 1; Y >= 0; --Y) {
        B.putByte(W.charCodeAt(Y));
      }
    }
    B.putBuffer(Z);
    return B;
  };
  n2.oidToDer = function (A) {
    var B = A.split(".");
    var Q = m3.util.createBuffer();
    Q.putByte(parseInt(B[0], 10) * 40 + parseInt(B[1], 10));
    var Z;
    var G;
    var Y;
    var I;
    for (var W = 2; W < B.length; ++W) {
      Z = true;
      G = [];
      Y = parseInt(B[W], 10);
      do {
        I = Y & 127;
        Y = Y >>> 7;
        if (!Z) {
          I |= 128;
        }
        G.push(I);
        Z = false;
      } while (Y > 0);
      for (var J = G.length - 1; J >= 0; --J) {
        Q.putByte(G[J]);
      }
    }
    return Q;
  };
  n2.derToOid = function (A) {
    var B;
    if (typeof A === "string") {
      A = m3.util.createBuffer(A);
    }
    var Q = A.getByte();
    B = Math.floor(Q / 40) + "." + Q % 40;
    var Z = 0;
    while (A.length() > 0) {
      Q = A.getByte();
      Z = Z << 7;
      if (Q & 128) {
        Z += Q & 127;
      } else {
        B += "." + (Z + Q);
        Z = 0;
      }
    }
    return B;
  };
  n2.utcTimeToDate = function (A) {
    var B = new Date();
    var Q = parseInt(A.substr(0, 2), 10);
    Q = Q >= 50 ? 1900 + Q : 2000 + Q;
    var Z = parseInt(A.substr(2, 2), 10) - 1;
    var G = parseInt(A.substr(4, 2), 10);
    var Y = parseInt(A.substr(6, 2), 10);
    var I = parseInt(A.substr(8, 2), 10);
    var W = 0;
    if (A.length > 11) {
      var J = A.charAt(10);
      var X = 10;
      if (J !== "+" && J !== "-") {
        W = parseInt(A.substr(10, 2), 10);
        X += 2;
      }
    }
    B.setUTCFullYear(Q, Z, G);
    B.setUTCHours(Y, I, W, 0);
    if (X) {
      J = A.charAt(X);
      if (J === "+" || J === "-") {
        var F = parseInt(A.substr(X + 1, 2), 10);
        var V = parseInt(A.substr(X + 4, 2), 10);
        var K = F * 60 + V;
        K *= 60000;
        if (J === "+") {
          B.setTime(+B - K);
        } else {
          B.setTime(+B + K);
        }
      }
    }
    return B;
  };
  n2.generalizedTimeToDate = function (A) {
    var B = new Date();
    var Q = parseInt(A.substr(0, 4), 10);
    var Z = parseInt(A.substr(4, 2), 10) - 1;
    var G = parseInt(A.substr(6, 2), 10);
    var Y = parseInt(A.substr(8, 2), 10);
    var I = parseInt(A.substr(10, 2), 10);
    var W = parseInt(A.substr(12, 2), 10);
    var J = 0;
    var X = 0;
    var F = false;
    if (A.charAt(A.length - 1) === "Z") {
      F = true;
    }
    var V = A.length - 5;
    var K = A.charAt(V);
    if (K === "+" || K === "-") {
      var H = parseInt(A.substr(V + 1, 2), 10);
      var z = parseInt(A.substr(V + 4, 2), 10);
      X = H * 60 + z;
      X *= 60000;
      if (K === "+") {
        X *= -1;
      }
      F = true;
    }
    if (A.charAt(14) === ".") {
      J = parseFloat(A.substr(14), 10) * 1000;
    }
    if (F) {
      B.setUTCFullYear(Q, Z, G);
      B.setUTCHours(Y, I, W, J);
      B.setTime(+B + X);
    } else {
      B.setFullYear(Q, Z, G);
      B.setHours(Y, I, W, J);
    }
    return B;
  };
  n2.dateToUtcTime = function (A) {
    if (typeof A === "string") {
      return A;
    }
    var B = "";
    var Q = [];
    Q.push(("" + A.getUTCFullYear()).substr(2));
    Q.push("" + (A.getUTCMonth() + 1));
    Q.push("" + A.getUTCDate());
    Q.push("" + A.getUTCHours());
    Q.push("" + A.getUTCMinutes());
    Q.push("" + A.getUTCSeconds());
    for (var Z = 0; Z < Q.length; ++Z) {
      if (Q[Z].length < 2) {
        B += "0";
      }
      B += Q[Z];
    }
    B += "Z";
    return B;
  };
  n2.dateToGeneralizedTime = function (A) {
    if (typeof A === "string") {
      return A;
    }
    var B = "";
    var Q = [];
    Q.push("" + A.getUTCFullYear());
    Q.push("" + (A.getUTCMonth() + 1));
    Q.push("" + A.getUTCDate());
    Q.push("" + A.getUTCHours());
    Q.push("" + A.getUTCMinutes());
    Q.push("" + A.getUTCSeconds());
    for (var Z = 0; Z < Q.length; ++Z) {
      if (Q[Z].length < 2) {
        B += "0";
      }
      B += Q[Z];
    }
    B += "Z";
    return B;
  };
  n2.integerToDer = function (A) {
    var B = m3.util.createBuffer();
    if (A >= -128 && A < 128) {
      return B.putSignedInt(A, 8);
    }
    if (A >= -32768 && A < 32768) {
      return B.putSignedInt(A, 16);
    }
    if (A >= -8388608 && A < 8388608) {
      return B.putSignedInt(A, 24);
    }
    if (A >= -2147483648 && A < 2147483648) {
      return B.putSignedInt(A, 32);
    }
    var Q = new Error("Integer too large; max is 32-bits.");
    Q.integer = A;
    throw Q;
  };
  n2.derToInteger = function (A) {
    if (typeof A === "string") {
      A = m3.util.createBuffer(A);
    }
    var B = A.length() * 8;
    if (B > 32) {
      throw new Error("Integer too large; max is 32-bits.");
    }
    return A.getSignedInt(B);
  };
  n2.validate = function (A, B, Q, Z) {
    var G = false;
    if ((A.tagClass === B.tagClass || typeof B.tagClass === "undefined") && (A.type === B.type || typeof B.type === "undefined")) {
      if (A.constructed === B.constructed || typeof B.constructed === "undefined") {
        G = true;
        if (B.value && m3.util.isArray(B.value)) {
          var Y = 0;
          for (var I = 0; G && I < B.value.length; ++I) {
            G = B.value[I].optional || false;
            if (A.value[Y]) {
              G = n2.validate(A.value[Y], B.value[I], Q, Z);
              if (G) {
                ++Y;
              } else if (B.value[I].optional) {
                G = true;
              }
            }
            if (!G && Z) {
              Z.push("[" + B.name + "] Tag class \"" + B.tagClass + "\", type \"" + B.type + "\" expected value length \"" + B.value.length + "\", got \"" + A.value.length + "\"");
            }
          }
        }
        if (G && Q) {
          if (B.capture) {
            Q[B.capture] = A.value;
          }
          if (B.captureAsn1) {
            Q[B.captureAsn1] = A;
          }
          if (B.captureBitStringContents && "bitStringContents" in A) {
            Q[B.captureBitStringContents] = A.bitStringContents;
          }
          if (B.captureBitStringValue && "bitStringContents" in A) {
            var W;
            if (A.bitStringContents.length < 2) {
              Q[B.captureBitStringValue] = "";
            } else {
              var J = A.bitStringContents.charCodeAt(0);
              if (J !== 0) {
                throw new Error("captureBitStringValue only supported for zero unused bits");
              }
              Q[B.captureBitStringValue] = A.bitStringContents.slice(1);
            }
          }
        }
      } else if (Z) {
        Z.push("[" + B.name + "] Expected constructed \"" + B.constructed + "\", got \"" + A.constructed + "\"");
      }
    } else if (Z) {
      if (A.tagClass !== B.tagClass) {
        Z.push("[" + B.name + "] Expected tag class \"" + B.tagClass + "\", got \"" + A.tagClass + "\"");
      }
      if (A.type !== B.type) {
        Z.push("[" + B.name + "] Expected type \"" + B.type + "\", got \"" + A.type + "\"");
      }
    }
    return G;
  };
  var fSB = /[^\\u0000-\\u00ff]/;
  n2.prettyPrint = function (A, B, Q) {
    var Z = "";
    B = B || 0;
    Q = Q || 2;
    if (B > 0) {
      Z += `
`;
    }
    var G = "";
    for (var Y = 0; Y < B * Q; ++Y) {
      G += " ";
    }
    Z += G + "Tag: ";
    switch (A.tagClass) {
      case n2.Class.UNIVERSAL:
        Z += "Universal:";
        break;
      case n2.Class.APPLICATION:
        Z += "Application:";
        break;
      case n2.Class.CONTEXT_SPECIFIC:
        Z += "Context-Specific:";
        break;
      case n2.Class.PRIVATE:
        Z += "Private:";
        break;
    }
    if (A.tagClass === n2.Class.UNIVERSAL) {
      Z += A.type;
      switch (A.type) {
        case n2.Type.NONE:
          Z += " (None)";
          break;
        case n2.Type.BOOLEAN:
          Z += " (Boolean)";
          break;
        case n2.Type.INTEGER:
          Z += " (Integer)";
          break;
        case n2.Type.BITSTRING:
          Z += " (Bit string)";
          break;
        case n2.Type.OCTETSTRING:
          Z += " (Octet string)";
          break;
        case n2.Type.NULL:
          Z += " (Null)";
          break;
        case n2.Type.OID:
          Z += " (Object Identifier)";
          break;
        case n2.Type.ODESC:
          Z += " (Object Descriptor)";
          break;
        case n2.Type.EXTERNAL:
          Z += " (External or Instance of)";
          break;
        case n2.Type.REAL:
          Z += " (Real)";
          break;
        case n2.Type.ENUMERATED:
          Z += " (Enumerated)";
          break;
        case n2.Type.EMBEDDED:
          Z += " (Embedded PDV)";
          break;
        case n2.Type.UTF8:
          Z += " (UTF8)";
          break;
        case n2.Type.ROID:
          Z += " (Relative Object Identifier)";
          break;
        case n2.Type.SEQUENCE:
          Z += " (Sequence)";
          break;
        case n2.Type.SET:
          Z += " (Set)";
          break;
        case n2.Type.PRINTABLESTRING:
          Z += " (Printable String)";
          break;
        case n2.Type.IA5String:
          Z += " (IA5String (ASCII))";
          break;
        case n2.Type.UTCTIME:
          Z += " (UTC time)";
          break;
        case n2.Type.GENERALIZEDTIME:
          Z += " (Generalized time)";
          break;
        case n2.Type.BMPSTRING:
          Z += " (BMP String)";
          break;
      }
    } else {
      Z += A.type;
    }
    Z += `
`;
    Z += `${G + "Constructed: " + A.constructed}
`;
    if (A.composed) {
      var I = 0;
      var W = "";
      for (var Y = 0; Y < A.value.length; ++Y) {
        if (A.value[Y] !== undefined) {
          I += 1;
          W += n2.prettyPrint(A.value[Y], B + 1, Q);
          if (Y + 1 < A.value.length) {
            W += ",";
          }
        }
      }
      Z += G + "Sub values: " + I + W;
    } else {
      Z += G + "Value: ";
      if (A.type === n2.Type.OID) {
        var J = n2.derToOid(A.value);
        Z += J;
        if (m3.pki && m3.pki.oids) {
          if (J in m3.pki.oids) {
            Z += " (" + m3.pki.oids[J] + ") ";
          }
        }
      }
      if (A.type === n2.Type.INTEGER) {
        try {
          Z += n2.derToInteger(A.value);
        } catch (F) {
          Z += "0x" + m3.util.bytesToHex(A.value);
        }
      } else if (A.type === n2.Type.BITSTRING) {
        if (A.value.length > 1) {
          Z += "0x" + m3.util.bytesToHex(A.value.slice(1));
        } else {
          Z += "(none)";
        }
        if (A.value.length > 0) {
          var X = A.value.charCodeAt(0);
          if (X == 1) {
            Z += " (1 unused bit shown)";
          } else if (X > 1) {
            Z += " (" + X + " unused bits shown)";
          }
        }
      } else if (A.type === n2.Type.OCTETSTRING) {
        if (!fSB.test(A.value)) {
          Z += "(" + A.value + ") ";
        }
        Z += "0x" + m3.util.bytesToHex(A.value);
      } else if (A.type === n2.Type.UTF8) {
        try {
          Z += m3.util.decodeUtf8(A.value);
        } catch (F) {
          if (F.message === "URI malformed") {
            Z += "0x" + m3.util.bytesToHex(A.value) + " (malformed UTF8)";
          } else {
            throw F;
          }
        }
      } else if (A.type === n2.Type.PRINTABLESTRING || A.type === n2.Type.IA5String) {
        Z += A.value;
      } else if (fSB.test(A.value)) {
        Z += "0x" + m3.util.bytesToHex(A.value);
      } else if (A.value.length === 0) {
        Z += "[null]";
      } else {
        Z += A.value;
      }
    }
    return Z;
  };
}