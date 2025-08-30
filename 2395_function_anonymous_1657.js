(e27, g0B) => {
  g0B.exports = {
    copy: ky6,
    checkDataType: uz0,
    checkDataTypes: _y6,
    coerceToTypes: xy6,
    toHash: dz0,
    getProperty: cz0,
    escapeQuotes: lz0,
    equal: cy1(),
    ucs2length: b0B(),
    varOccurences: fy6,
    varReplace: hy6,
    schemaHasRules: gy6,
    schemaHasRulesExcept: uy6,
    schemaUnknownRules: my6,
    toQuotedString: mz0,
    getPathExpr: dy6,
    getPath: cy6,
    getData: iy6,
    unescapeFragment: ny6,
    unescapeJsonPointer: iz0,
    escapeFragment: ay6,
    escapeJsonPointer: pz0
  };
  function ky6(A, B) {
    B = B || {};
    for (var Q in A) {
      B[Q] = A[Q];
    }
    return B;
  }
  function uz0(A, B, Q, Z) {
    var G = Z ? " !== " : " === ";
    var Y = Z ? " || " : " && ";
    var I = Z ? "!" : "";
    var W = Z ? "" : "!";
    switch (A) {
      case "null":
        return B + G + "null";
      case "array":
        return I + "Array.isArray(" + B + ")";
      case "object":
        return "(" + I + B + Y + "typeof " + B + G + "\"object\"" + Y + W + "Array.isArray(" + B + "))";
      case "integer":
        return "(typeof " + B + G + "\"number\"" + Y + W + "(" + B + " % 1)" + Y + B + G + B + (Q ? Y + I + "isFinite(" + B + ")" : "") + ")";
      case "number":
        return "(typeof " + B + G + "\"" + A + "\"" + (Q ? Y + I + "isFinite(" + B + ")" : "") + ")";
      default:
        return "typeof " + B + G + "\"" + A + "\"";
    }
  }
  function _y6(A, B, Q) {
    switch (A.length) {
      case 1:
        return uz0(A[0], B, Q, true);
      default:
        var Z = "";
        var G = dz0(A);
        if (G.array && G.object) {
          Z = G.null ? "(" : "(!" + B + " || ";
          Z += "typeof " + B + " !== \"object\")";
          delete G.null;
          delete G.array;
          delete G.object;
        }
        if (G.number) {
          delete G.integer;
        }
        for (var Y in G) {
          Z += (Z ? " && " : "") + uz0(Y, B, Q, true);
        }
        return Z;
    }
  }
  var f0B = dz0(["string", "number", "integer", "boolean", "null"]);
  function xy6(A, B) {
    if (Array.isArray(B)) {
      var Q = [];
      for (var Z = 0; Z < B.length; Z++) {
        var G = B[Z];
        if (f0B[G]) {
          Q[Q.length] = G;
        } else if (A === "array" && G === "array") {
          Q[Q.length] = G;
        }
      }
      if (Q.length) {
        return Q;
      }
    } else if (f0B[B]) {
      return [B];
    } else if (A === "array" && B === "array") {
      return ["array"];
    }
  }
  function dz0(A) {
    var B = {};
    for (var Q = 0; Q < A.length; Q++) {
      B[A[Q]] = true;
    }
    return B;
  }
  var vy6 = /^[a-z$_][a-z$_0-9]*$/i;
  var by6 = /'|\\/g;
  function cz0(A) {
    if (typeof A == "number") {
      return "[" + A + "]";
    } else if (vy6.test(A)) {
      return "." + A;
    } else {
      return "['" + lz0(A) + "']";
    }
  }
  function lz0(A) {
    return A.replace(by6, "\\$&").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\f/g, "\\f").replace(/\t/g, "\\t");
  }
  function fy6(A, B) {
    B += "[^0-9]";
    var Q = A.match(new RegExp(B, "g"));
    if (Q) {
      return Q.length;
    } else {
      return 0;
    }
  }
  function hy6(A, B, Q) {
    B += "([^0-9])";
    Q = Q.replace(/\$/g, "$$$$");
    return A.replace(new RegExp(B, "g"), Q + "$1");
  }
  function gy6(A, B) {
    if (typeof A == "boolean") {
      return !A;
    }
    for (var Q in A) {
      if (B[Q]) {
        return true;
      }
    }
  }
  function uy6(A, B, Q) {
    if (typeof A == "boolean") {
      return !A && Q != "not";
    }
    for (var Z in A) {
      if (Z != Q && B[Z]) {
        return true;
      }
    }
  }
  function my6(A, B) {
    if (typeof A == "boolean") {
      return;
    }
    for (var Q in A) {
      if (!B[Q]) {
        return Q;
      }
    }
  }
  function mz0(A) {
    return "'" + lz0(A) + "'";
  }
  function dy6(A, B, Q, Z) {
    var G = Q ? "'/' + " + B + (Z ? "" : ".replace(/~/g, '~0').replace(/\\//g, '~1')") : Z ? "'[' + " + B + " + ']'" : "'[\\'' + " + B + " + '\\']'";
    return h0B(A, G);
  }
  function cy6(A, B, Q) {
    var Z = Q ? mz0("/" + pz0(B)) : mz0(cz0(B));
    return h0B(A, Z);
  }
  var ly6 = /^\/(?:[^~]|~0|~1)*$/;
  var py6 = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function iy6(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    if (A === "") {
      return "rootData";
    }
    if (A[0] == "/") {
      if (!ly6.test(A)) {
        throw new Error("Invalid JSON-pointer: " + A);
      }
      G = A;
      Y = "rootData";
    } else {
      I = A.match(py6);
      if (!I) {
        throw new Error("Invalid JSON-pointer: " + A);
      }
      Z = +I[1];
      G = I[2];
      if (G == "#") {
        if (Z >= B) {
          throw new Error("Cannot access property/index " + Z + " levels up, current level is " + B);
        }
        return Q[B - Z];
      }
      if (Z > B) {
        throw new Error("Cannot access data " + Z + " levels up, current level is " + B);
      }
      Y = "data" + (B - Z || "");
      if (!G) {
        return Y;
      }
    }
    var W = Y;
    var J = G.split("/");
    for (var X = 0; X < J.length; X++) {
      var F = J[X];
      if (F) {
        Y += cz0(iz0(F));
        W += " && " + Y;
      }
    }
    return W;
  }
  function h0B(A, B) {
    if (A == "\"\"") {
      return B;
    }
    return (A + " + " + B).replace(/([^\\])' \+ '/g, "$1");
  }
  function ny6(A) {
    return iz0(decodeURIComponent(A));
  }
  function ay6(A) {
    return encodeURIComponent(pz0(A));
  }
  function pz0(A) {
    return A.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  function iz0(A) {
    return A.replace(/~1/g, "/").replace(/~0/g, "~");
  }
}