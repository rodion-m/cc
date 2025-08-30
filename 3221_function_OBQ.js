function OBQ(A, B, Q) {
  if (!P0.isObject(A)) {
    throw new TypeError("target must be an object");
  }
  B = B || new (EX1 || FormData)();
  Q = P0.toFlatObject(Q, {
    metaTokens: true,
    dots: false,
    indexes: false
  }, false, function z(D, C) {
    return !P0.isUndefined(C[D]);
  });
  let Z = Q.metaTokens;
  let G = Q.visitor || F;
  let Y = Q.dots;
  let I = Q.indexes;
  let J = (Q.Blob || typeof Blob !== "undefined" && Blob) && P0.isSpecCompliantForm(B);
  if (!P0.isFunction(G)) {
    throw new TypeError("visitor must be a function");
  }
  function X(z) {
    if (z === null) {
      return "";
    }
    if (P0.isDate(z)) {
      return z.toISOString();
    }
    if (!J && P0.isBlob(z)) {
      throw new c2("Blob is not supported. Use a Buffer instead.");
    }
    if (P0.isArrayBuffer(z) || P0.isTypedArray(z)) {
      if (J && typeof Blob === "function") {
        return new Blob([z]);
      } else {
        return Buffer.from(z);
      }
    }
    return z;
  }
  function F(z, D, C) {
    let w = z;
    if (z && !C && typeof z === "object") {
      if (P0.endsWith(D, "{}")) {
        D = Z ? D : D.slice(0, -2);
        z = JSON.stringify(z);
      } else if (P0.isArray(z) && LBQ(z) || (P0.isFileList(z) || P0.endsWith(D, "[]")) && (w = P0.toArray(z))) {
        D = Wx0(D);
        w.forEach(function L(N, T) {
          if (!P0.isUndefined(N) && N !== null) {
            B.append(I === true ? Ix0([D], T, Y) : I === null ? D : D + "[]", X(N));
          }
        });
        return false;
      }
    }
    if ($m1(z)) {
      return true;
    }
    B.append(Ix0(C, D, Y), X(z));
    return false;
  }
  let V = [];
  let K = Object.assign(MBQ, {
    defaultVisitor: F,
    convertValue: X,
    isVisitable: $m1
  });
  function H(z, D) {
    if (P0.isUndefined(z)) {
      return;
    }
    if (V.indexOf(z) !== -1) {
      throw Error("Circular reference detected in " + D.join("."));
    }
    V.push(z);
    P0.forEach(z, function C(w, L) {
      if ((!P0.isUndefined(w) && w !== null && G.call(B, w, P0.isString(L) ? L.trim() : L, D, K)) === true) {
        H(w, D ? D.concat(L) : [L]);
      }
    });
    V.pop();
  }
  if (!P0.isObject(A)) {
    throw new TypeError("data must be an object");
  }
  H(A);
  return B;
}