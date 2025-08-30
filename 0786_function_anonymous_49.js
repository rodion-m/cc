(xd5, a_0) => {
  var W6;
  var h2Q = Gm1();
  var g2Q = vk0();
  var u2Q = fk0();
  var m2Q = gk0();
  var d2Q = mk0();
  var ec = ck0();
  var tc = VX1();
  var c2Q = ik0();
  var l2Q = ak0();
  var p2Q = rk0();
  var i2Q = tk0();
  var n2Q = A_0();
  var a2Q = Q_0();
  var s2Q = G_0();
  var r2Q = J_0();
  var i_0 = Function;
  function Km1(A) {
    try {
      return i_0("\"use strict\"; return (" + A + ").constructor;")();
    } catch (B) {}
  }
  var G21 = Ym1();
  var o2Q = H_0();
  function Hm1() {
    throw new tc();
  }
  var t2Q = G21 ? function () {
    try {
      arguments.callee;
      return Hm1;
    } catch (A) {
      try {
        return G21(arguments, "callee").get;
      } catch (B) {
        return Hm1;
      }
    }
  }() : Hm1;
  var rc = U_0()();
  var UW = d_0();
  var e2Q = Jm1();
  var ABQ = Wm1();
  var n_0 = Xm1();
  var Y21 = zX1();
  var oc = {};
  var BBQ = typeof Uint8Array === "undefined" || !UW ? W6 : UW(Uint8Array);
  var tb = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError === "undefined" ? W6 : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? W6 : ArrayBuffer,
    "%ArrayIteratorPrototype%": rc && UW ? UW([][Symbol.iterator]()) : W6,
    "%AsyncFromSyncIteratorPrototype%": W6,
    "%AsyncFunction%": oc,
    "%AsyncGenerator%": oc,
    "%AsyncGeneratorFunction%": oc,
    "%AsyncIteratorPrototype%": oc,
    "%Atomics%": typeof Atomics === "undefined" ? W6 : Atomics,
    "%BigInt%": typeof BigInt === "undefined" ? W6 : BigInt,
    "%BigInt64Array%": typeof BigInt64Array === "undefined" ? W6 : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array === "undefined" ? W6 : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView === "undefined" ? W6 : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": g2Q,
    "%eval%": eval,
    "%EvalError%": u2Q,
    "%Float16Array%": typeof Float16Array === "undefined" ? W6 : Float16Array,
    "%Float32Array%": typeof Float32Array === "undefined" ? W6 : Float32Array,
    "%Float64Array%": typeof Float64Array === "undefined" ? W6 : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? W6 : FinalizationRegistry,
    "%Function%": i_0,
    "%GeneratorFunction%": oc,
    "%Int8Array%": typeof Int8Array === "undefined" ? W6 : Int8Array,
    "%Int16Array%": typeof Int16Array === "undefined" ? W6 : Int16Array,
    "%Int32Array%": typeof Int32Array === "undefined" ? W6 : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": rc && UW ? UW(UW([][Symbol.iterator]())) : W6,
    "%JSON%": typeof JSON === "object" ? JSON : W6,
    "%Map%": typeof Map === "undefined" ? W6 : Map,
    "%MapIteratorPrototype%": typeof Map === "undefined" || !rc || !UW ? W6 : UW(new Map()[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": h2Q,
    "%Object.getOwnPropertyDescriptor%": G21,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise === "undefined" ? W6 : Promise,
    "%Proxy%": typeof Proxy === "undefined" ? W6 : Proxy,
    "%RangeError%": m2Q,
    "%ReferenceError%": d2Q,
    "%Reflect%": typeof Reflect === "undefined" ? W6 : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set === "undefined" ? W6 : Set,
    "%SetIteratorPrototype%": typeof Set === "undefined" || !rc || !UW ? W6 : UW(new Set()[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? W6 : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": rc && UW ? UW(""[Symbol.iterator]()) : W6,
    "%Symbol%": rc ? Symbol : W6,
    "%SyntaxError%": ec,
    "%ThrowTypeError%": t2Q,
    "%TypedArray%": BBQ,
    "%TypeError%": tc,
    "%Uint8Array%": typeof Uint8Array === "undefined" ? W6 : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? W6 : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array === "undefined" ? W6 : Uint16Array,
    "%Uint32Array%": typeof Uint32Array === "undefined" ? W6 : Uint32Array,
    "%URIError%": c2Q,
    "%WeakMap%": typeof WeakMap === "undefined" ? W6 : WeakMap,
    "%WeakRef%": typeof WeakRef === "undefined" ? W6 : WeakRef,
    "%WeakSet%": typeof WeakSet === "undefined" ? W6 : WeakSet,
    "%Function.prototype.call%": Y21,
    "%Function.prototype.apply%": n_0,
    "%Object.defineProperty%": o2Q,
    "%Object.getPrototypeOf%": e2Q,
    "%Math.abs%": l2Q,
    "%Math.floor%": p2Q,
    "%Math.max%": i2Q,
    "%Math.min%": n2Q,
    "%Math.pow%": a2Q,
    "%Math.round%": s2Q,
    "%Math.sign%": r2Q,
    "%Reflect.getPrototypeOf%": ABQ
  };
  if (UW) {
    try {
      null.error;
    } catch (A) {
      zm1 = UW(UW(A));
      tb["%Error.prototype%"] = zm1;
    }
  }
  var zm1;
  var QBQ = function A(B) {
    var Q;
    if (B === "%AsyncFunction%") {
      Q = Km1("async function () {}");
    } else if (B === "%GeneratorFunction%") {
      Q = Km1("function* () {}");
    } else if (B === "%AsyncGeneratorFunction%") {
      Q = Km1("async function* () {}");
    } else if (B === "%AsyncGenerator%") {
      var Z = A("%AsyncGeneratorFunction%");
      if (Z) {
        Q = Z.prototype;
      }
    } else if (B === "%AsyncIteratorPrototype%") {
      var G = A("%AsyncGenerator%");
      if (G && UW) {
        Q = UW(G.prototype);
      }
    }
    tb[B] = Q;
    return Q;
  };
  var l_0 = {
    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
    "%ArrayPrototype%": ["Array", "prototype"],
    "%ArrayProto_entries%": ["Array", "prototype", "entries"],
    "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
    "%ArrayProto_keys%": ["Array", "prototype", "keys"],
    "%ArrayProto_values%": ["Array", "prototype", "values"],
    "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
    "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
    "%BooleanPrototype%": ["Boolean", "prototype"],
    "%DataViewPrototype%": ["DataView", "prototype"],
    "%DatePrototype%": ["Date", "prototype"],
    "%ErrorPrototype%": ["Error", "prototype"],
    "%EvalErrorPrototype%": ["EvalError", "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
    "%FunctionPrototype%": ["Function", "prototype"],
    "%Generator%": ["GeneratorFunction", "prototype"],
    "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
    "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
    "%JSONParse%": ["JSON", "parse"],
    "%JSONStringify%": ["JSON", "stringify"],
    "%MapPrototype%": ["Map", "prototype"],
    "%NumberPrototype%": ["Number", "prototype"],
    "%ObjectPrototype%": ["Object", "prototype"],
    "%ObjProto_toString%": ["Object", "prototype", "toString"],
    "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
    "%PromisePrototype%": ["Promise", "prototype"],
    "%PromiseProto_then%": ["Promise", "prototype", "then"],
    "%Promise_all%": ["Promise", "all"],
    "%Promise_reject%": ["Promise", "reject"],
    "%Promise_resolve%": ["Promise", "resolve"],
    "%RangeErrorPrototype%": ["RangeError", "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
    "%RegExpPrototype%": ["RegExp", "prototype"],
    "%SetPrototype%": ["Set", "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
    "%StringPrototype%": ["String", "prototype"],
    "%SymbolPrototype%": ["Symbol", "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
    "%TypedArrayPrototype%": ["TypedArray", "prototype"],
    "%TypeErrorPrototype%": ["TypeError", "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
    "%URIErrorPrototype%": ["URIError", "prototype"],
    "%WeakMapPrototype%": ["WeakMap", "prototype"],
    "%WeakSetPrototype%": ["WeakSet", "prototype"]
  };
  var I21 = Z21();
  var DX1 = Vm1();
  var ZBQ = I21.call(Y21, Array.prototype.concat);
  var GBQ = I21.call(n_0, Array.prototype.splice);
  var p_0 = I21.call(Y21, String.prototype.replace);
  var CX1 = I21.call(Y21, String.prototype.slice);
  var YBQ = I21.call(Y21, RegExp.prototype.exec);
  var IBQ = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
  var WBQ = /\\(\\)?/g;
  var JBQ = function A(B) {
    var Q = CX1(B, 0, 1);
    var Z = CX1(B, -1);
    if (Q === "%" && Z !== "%") {
      throw new ec("invalid intrinsic syntax, expected closing `%`");
    } else if (Z === "%" && Q !== "%") {
      throw new ec("invalid intrinsic syntax, expected opening `%`");
    }
    var G = [];
    p_0(B, IBQ, function (Y, I, W, J) {
      G[G.length] = W ? p_0(J, WBQ, "$1") : I || Y;
    });
    return G;
  };
  var XBQ = function A(B, Q) {
    var Z = B;
    var G;
    if (DX1(l_0, Z)) {
      G = l_0[Z];
      Z = "%" + G[0] + "%";
    }
    if (DX1(tb, Z)) {
      var Y = tb[Z];
      if (Y === oc) {
        Y = QBQ(Z);
      }
      if (typeof Y === "undefined" && !Q) {
        throw new tc("intrinsic " + B + " exists, but is not available. Please file an issue!");
      }
      return {
        alias: G,
        name: Z,
        value: Y
      };
    }
    throw new ec("intrinsic " + B + " does not exist!");
  };
  a_0.exports = function A(B, Q) {
    if (typeof B !== "string" || B.length === 0) {
      throw new tc("intrinsic name must be a non-empty string");
    }
    if (arguments.length > 1 && typeof Q !== "boolean") {
      throw new tc("\"allowMissing\" argument must be a boolean");
    }
    if (YBQ(/^%?[^%]*%?$/, B) === null) {
      throw new ec("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    }
    var Z = JBQ(B);
    var G = Z.length > 0 ? Z[0] : "";
    var Y = XBQ("%" + G + "%", Q);
    var I = Y.name;
    var W = Y.value;
    var J = false;
    var X = Y.alias;
    if (X) {
      G = X[0];
      GBQ(Z, ZBQ([0, 1], X));
    }
    for (var F = 1, V = true; F < Z.length; F += 1) {
      var K = Z[F];
      var H = CX1(K, 0, 1);
      var z = CX1(K, -1);
      if ((H === "\"" || H === "'" || H === "`" || z === "\"" || z === "'" || z === "`") && H !== z) {
        throw new ec("property names with quotes must have matching quotes");
      }
      if (K === "constructor" || !V) {
        J = true;
      }
      G += "." + K;
      I = "%" + G + "%";
      if (DX1(tb, I)) {
        W = tb[I];
      } else if (W != null) {
        if (!(K in W)) {
          if (!Q) {
            throw new tc("base intrinsic for " + B + " exists, but the property is not available.");
          }
          return;
        }
        if (G21 && F + 1 >= Z.length) {
          var D = G21(W, K);
          V = !!D;
          if (V && "get" in D && !("originalValue" in D.get)) {
            W = D.get;
          } else {
            W = W[K];
          }
        } else {
          V = DX1(W, K);
          W = W[K];
        }
        if (V && !J) {
          tb[I] = W;
        }
      }
    }
    return W;
  };
}