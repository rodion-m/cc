Bl2 => {
  function V7(A, B, Q) {
    if (Q.globals) {
      A = Q.globals[A.name];
    }
    return new A(`${Q.context ? Q.context : "Value"} ${B}.`);
  }
  function Ot(A, B) {
    if (typeof A === "bigint") {
      throw V7(TypeError, "is a BigInt which cannot be converted to a number", B);
    }
    if (!B.globals) {
      return Number(A);
    }
    return B.globals.Number(A);
  }
  function ec2(A) {
    if (A > 0 && A % 1 === 0.5 && (A & 1) === 0 || A < 0 && A % 1 === -0.5 && (A & 1) === 1) {
      return E31(Math.floor(A));
    }
    return E31(Math.round(A));
  }
  function gS1(A) {
    return E31(Math.trunc(A));
  }
  function tc2(A) {
    if (A < 0) {
      return -1;
    } else {
      return 1;
    }
  }
  function yK6(A, B) {
    let Q = A % B;
    if (tc2(B) !== tc2(Q)) {
      return Q + B;
    }
    return Q;
  }
  function E31(A) {
    if (A === 0) {
      return 0;
    } else {
      return A;
    }
  }
  function Rt(A, {
    unsigned: B
  }) {
    let Q;
    let Z;
    if (B) {
      Q = 0;
      Z = 2 ** A - 1;
    } else {
      Q = -(2 ** (A - 1));
      Z = 2 ** (A - 1) - 1;
    }
    let G = 2 ** A;
    let Y = 2 ** (A - 1);
    return (I, W = {}) => {
      let J = Ot(I, W);
      J = E31(J);
      if (W.enforceRange) {
        if (!Number.isFinite(J)) {
          throw V7(TypeError, "is not a finite number", W);
        }
        J = gS1(J);
        if (J < Q || J > Z) {
          throw V7(TypeError, `is outside the accepted range of ${Q} to ${Z}, inclusive`, W);
        }
        return J;
      }
      if (!Number.isNaN(J) && W.clamp) {
        J = Math.min(Math.max(J, Q), Z);
        J = ec2(J);
        return J;
      }
      if (!Number.isFinite(J) || J === 0) {
        return 0;
      }
      J = gS1(J);
      if (J >= Q && J <= Z) {
        return J;
      }
      J = yK6(J, G);
      if (!B && J >= Y) {
        return J - G;
      }
      return J;
    };
  }
  function Al2(A, {
    unsigned: B
  }) {
    let Q = Number.MAX_SAFE_INTEGER;
    let Z = B ? 0 : Number.MIN_SAFE_INTEGER;
    let G = B ? BigInt.asUintN : BigInt.asIntN;
    return (Y, I = {}) => {
      let W = Ot(Y, I);
      W = E31(W);
      if (I.enforceRange) {
        if (!Number.isFinite(W)) {
          throw V7(TypeError, "is not a finite number", I);
        }
        W = gS1(W);
        if (W < Z || W > Q) {
          throw V7(TypeError, `is outside the accepted range of ${Z} to ${Q}, inclusive`, I);
        }
        return W;
      }
      if (!Number.isNaN(W) && I.clamp) {
        W = Math.min(Math.max(W, Z), Q);
        W = ec2(W);
        return W;
      }
      if (!Number.isFinite(W) || W === 0) {
        return 0;
      }
      let J = BigInt(gS1(W));
      J = G(A, J);
      return Number(J);
    };
  }
  Bl2.any = A => {
    return A;
  };
  Bl2.undefined = () => {
    return;
  };
  Bl2.boolean = A => {
    return Boolean(A);
  };
  Bl2.byte = Rt(8, {
    unsigned: false
  });
  Bl2.octet = Rt(8, {
    unsigned: true
  });
  Bl2.short = Rt(16, {
    unsigned: false
  });
  Bl2["unsigned short"] = Rt(16, {
    unsigned: true
  });
  Bl2.long = Rt(32, {
    unsigned: false
  });
  Bl2["unsigned long"] = Rt(32, {
    unsigned: true
  });
  Bl2["long long"] = Al2(64, {
    unsigned: false
  });
  Bl2["unsigned long long"] = Al2(64, {
    unsigned: true
  });
  Bl2.double = (A, B = {}) => {
    let Q = Ot(A, B);
    if (!Number.isFinite(Q)) {
      throw V7(TypeError, "is not a finite floating-point value", B);
    }
    return Q;
  };
  Bl2["unrestricted double"] = (A, B = {}) => {
    return Ot(A, B);
  };
  Bl2.float = (A, B = {}) => {
    let Q = Ot(A, B);
    if (!Number.isFinite(Q)) {
      throw V7(TypeError, "is not a finite floating-point value", B);
    }
    if (Object.is(Q, -0)) {
      return Q;
    }
    let Z = Math.fround(Q);
    if (!Number.isFinite(Z)) {
      throw V7(TypeError, "is outside the range of a single-precision floating-point value", B);
    }
    return Z;
  };
  Bl2["unrestricted float"] = (A, B = {}) => {
    let Q = Ot(A, B);
    if (isNaN(Q)) {
      return Q;
    }
    if (Object.is(Q, -0)) {
      return Q;
    }
    return Math.fround(Q);
  };
  Bl2.DOMString = (A, B = {}) => {
    if (B.treatNullAsEmptyString && A === null) {
      return "";
    }
    if (typeof A === "symbol") {
      throw V7(TypeError, "is a symbol, which cannot be converted to a string", B);
    }
    return (B.globals ? B.globals.String : String)(A);
  };
  Bl2.ByteString = (A, B = {}) => {
    let Q = Bl2.DOMString(A, B);
    let Z;
    for (let G = 0; (Z = Q.codePointAt(G)) !== undefined; ++G) {
      if (Z > 255) {
        throw V7(TypeError, "is not a valid ByteString", B);
      }
    }
    return Q;
  };
  Bl2.USVString = (A, B = {}) => {
    let Q = Bl2.DOMString(A, B);
    let Z = Q.length;
    let G = [];
    for (let Y = 0; Y < Z; ++Y) {
      let I = Q.charCodeAt(Y);
      if (I < 55296 || I > 57343) {
        G.push(String.fromCodePoint(I));
      } else if (I >= 56320 && I <= 57343) {
        G.push(String.fromCodePoint(65533));
      } else if (Y === Z - 1) {
        G.push(String.fromCodePoint(65533));
      } else {
        let W = Q.charCodeAt(Y + 1);
        if (W >= 56320 && W <= 57343) {
          let J = I & 1023;
          let X = W & 1023;
          G.push(String.fromCodePoint(65536 + J * 1024 + X));
          ++Y;
        } else {
          G.push(String.fromCodePoint(65533));
        }
      }
    }
    return G.join("");
  };
  Bl2.object = (A, B = {}) => {
    if (A === null || typeof A !== "object" && typeof A !== "function") {
      throw V7(TypeError, "is not an object", B);
    }
    return A;
  };
  var kK6 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
  var _K6 = typeof SharedArrayBuffer === "function" ? Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get : null;
  function SF0(A) {
    try {
      kK6.call(A);
      return true;
    } catch {
      return false;
    }
  }
  function Lt(A) {
    try {
      _K6.call(A);
      return true;
    } catch {
      return false;
    }
  }
  function Mt(A) {
    try {
      new Uint8Array(A);
      return false;
    } catch {
      return true;
    }
  }
  Bl2.ArrayBuffer = (A, B = {}) => {
    if (!SF0(A)) {
      if (B.allowShared && !Lt(A)) {
        throw V7(TypeError, "is not an ArrayBuffer or SharedArrayBuffer", B);
      }
      throw V7(TypeError, "is not an ArrayBuffer", B);
    }
    if (Mt(A)) {
      throw V7(TypeError, "is a detached ArrayBuffer", B);
    }
    return A;
  };
  var xK6 = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
  Bl2.DataView = (A, B = {}) => {
    try {
      xK6.call(A);
    } catch (Q) {
      throw V7(TypeError, "is not a DataView", B);
    }
    if (!B.allowShared && Lt(A.buffer)) {
      throw V7(TypeError, "is backed by a SharedArrayBuffer, which is not allowed", B);
    }
    if (Mt(A.buffer)) {
      throw V7(TypeError, "is backed by a detached ArrayBuffer", B);
    }
    return A;
  };
  var vK6 = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array).prototype, Symbol.toStringTag).get;
  [Int8Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array, Uint8ClampedArray, Float32Array, Float64Array].forEach(A => {
    let {
      name: B
    } = A;
    let Q = /^[AEIOU]/u.test(B) ? "an" : "a";
    Bl2[B] = (Z, G = {}) => {
      if (!ArrayBuffer.isView(Z) || vK6.call(Z) !== B) {
        throw V7(TypeError, `is not ${Q} ${B} object`, G);
      }
      if (!G.allowShared && Lt(Z.buffer)) {
        throw V7(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", G);
      }
      if (Mt(Z.buffer)) {
        throw V7(TypeError, "is a view on a detached ArrayBuffer", G);
      }
      return Z;
    };
  });
  Bl2.ArrayBufferView = (A, B = {}) => {
    if (!ArrayBuffer.isView(A)) {
      throw V7(TypeError, "is not a view on an ArrayBuffer or SharedArrayBuffer", B);
    }
    if (!B.allowShared && Lt(A.buffer)) {
      throw V7(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", B);
    }
    if (Mt(A.buffer)) {
      throw V7(TypeError, "is a view on a detached ArrayBuffer", B);
    }
    return A;
  };
  Bl2.BufferSource = (A, B = {}) => {
    if (ArrayBuffer.isView(A)) {
      if (!B.allowShared && Lt(A.buffer)) {
        throw V7(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", B);
      }
      if (Mt(A.buffer)) {
        throw V7(TypeError, "is a view on a detached ArrayBuffer", B);
      }
      return A;
    }
    if (!B.allowShared && !SF0(A)) {
      throw V7(TypeError, "is not an ArrayBuffer or a view on one", B);
    }
    if (B.allowShared && !Lt(A) && !SF0(A)) {
      throw V7(TypeError, "is not an ArrayBuffer, SharedArrayBuffer, or a view on one", B);
    }
    if (Mt(A)) {
      throw V7(TypeError, "is a detached ArrayBuffer", B);
    }
    return A;
  };
  Bl2.DOMTimeStamp = Bl2["unsigned long long"];
}