() => {
  var A = typeof document != "undefined" && document.currentScript ? document.currentScript.src : undefined;
  return function (B = {}) {
    J ||= B !== undefined ? B : {};
    J.ready = new Promise(function (T1, b1) {
      X = T1;
      F = b1;
    });
    var Q;
    var Z;
    var G = Object.assign({}, J);
    var Y = "";
    if (typeof document != "undefined" && document.currentScript) {
      Y = document.currentScript.src;
    }
    if (A) {
      Y = A;
    }
    Y = Y.indexOf("blob:") !== 0 ? Y.substr(0, Y.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "";
    var I = console.log.bind(console);
    var W = console.warn.bind(console);
    Object.assign(J, G);
    G = null;
    if (typeof WebAssembly != "object") {
      m("no native wasm support detected");
    }
    var J;
    var X;
    var F;
    var V;
    var K = false;
    function H(T1, b1, w0) {
      w0 = b1 + w0;
      for (var _0 = ""; !(b1 >= w0);) {
        var U0 = T1[b1++];
        if (!U0) {
          break;
        }
        if (U0 & 128) {
          var g0 = T1[b1++] & 63;
          if ((U0 & 224) == 192) {
            _0 += String.fromCharCode((U0 & 31) << 6 | g0);
          } else {
            var VA = T1[b1++] & 63;
            if ((U0 = (U0 & 240) == 224 ? (U0 & 15) << 12 | g0 << 6 | VA : (U0 & 7) << 18 | g0 << 12 | VA << 6 | T1[b1++] & 63) < 65536) {
              _0 += String.fromCharCode(U0);
            } else {
              U0 -= 65536;
              _0 += String.fromCharCode(U0 >> 10 | 55296, U0 & 1023 | 56320);
            }
          }
        } else {
          _0 += String.fromCharCode(U0);
        }
      }
      return _0;
    }
    function z() {
      var T1 = V.buffer;
      J.HEAP8 = D = new Int8Array(T1);
      J.HEAP16 = w = new Int16Array(T1);
      J.HEAP32 = N = new Int32Array(T1);
      J.HEAPU8 = C = new Uint8Array(T1);
      J.HEAPU16 = L = new Uint16Array(T1);
      J.HEAPU32 = T = new Uint32Array(T1);
      J.HEAPF32 = M = new Float32Array(T1);
      J.HEAPF64 = P = new Float64Array(T1);
    }
    var D;
    var C;
    var w;
    var L;
    var N;
    var T;
    var M;
    var P;
    var _;
    var b = [];
    var j = [];
    var l = [];
    var u = 0;
    var o = null;
    function m(T1) {
      W(T1 = "Aborted(" + T1 + ")");
      K = true;
      F(T1 = new WebAssembly.RuntimeError(T1 + ". Build with -sASSERTIONS for more info."));
      throw T1;
    }
    function S() {
      return Q.startsWith("data:application/octet-stream;base64,");
    }
    function a() {
      try {
        throw "both async and sync fetching of the wasm failed";
      } catch (T1) {
        m(T1);
      }
    }
    function W1(T1) {
      while (T1.length > 0) {
        T1.shift()(J);
      }
    }
    function I1(T1) {
      if (T1 === undefined) {
        return "_unknown";
      }
      var b1 = (T1 = T1.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
      if (b1 >= 48 && b1 <= 57) {
        return "_" + T1;
      } else {
        return T1;
      }
    }
    function P1(T1, b1) {
      T1 = I1(T1);
      return function () {
        return b1.apply(this, arguments);
      };
    }
    Q = "yoga.wasm";
    if (!S()) {
      Q = Y + Q;
    }
    var n1 = [{}, {
      value: undefined
    }, {
      value: null
    }, {
      value: true
    }, {
      value: false
    }];
    var Y0 = [];
    function R0(T1) {
      var b1 = Error;
      var w0 = P1(T1, function (_0) {
        this.name = T1;
        this.message = _0;
        if ((_0 = Error(_0).stack) !== undefined) {
          this.stack = `${this.toString()}
${_0.replace(/^Error(:[^\n]*)?\n/, "")}`;
        }
      });
      w0.prototype = Object.create(b1.prototype);
      w0.prototype.constructor = w0;
      w0.prototype.toString = function () {
        if (this.message === undefined) {
          return this.name;
        } else {
          return this.name + ": " + this.message;
        }
      };
      return w0;
    }
    var q0 = undefined;
    function H1(T1) {
      throw new q0(T1);
    }
    var m1 = T1 => {
      if (!T1) {
        H1("Cannot use deleted val. handle = " + T1);
      }
      return n1[T1].value;
    };
    var k1 = T1 => {
      switch (T1) {
        case undefined:
          return 1;
        case null:
          return 2;
        case true:
          return 3;
        case false:
          return 4;
        default:
          var b1 = Y0.length ? Y0.pop() : n1.length;
          n1[b1] = {
            fa: 1,
            value: T1
          };
          return b1;
      }
    };
    var I0 = undefined;
    var F0 = undefined;
    function H0(T1) {
      var b1 = "";
      for (; C[T1];) {
        b1 += F0[C[T1++]];
      }
      return b1;
    }
    var A1 = [];
    function G1() {
      while (A1.length) {
        var T1 = A1.pop();
        T1.L.Z = false;
        T1.delete();
      }
    }
    var F1 = undefined;
    var h1 = {};
    function N1(T1, b1) {
      for (b1 === undefined && H1("ptr should not be undefined"); T1.P;) {
        b1 = T1.aa(b1);
        T1 = T1.P;
      }
      return b1;
    }
    var y1 = {};
    function s1(T1) {
      var b1 = H0(T1 = v4(T1));
      GQ(T1);
      return b1;
    }
    function l1(T1, b1) {
      var w0 = y1[T1];
      if (w0 === undefined) {
        H1(b1 + " has unknown type " + s1(T1));
      }
      return w0;
    }
    function B0() {}
    var $0 = false;
    function C1(T1) {
      --T1.count.value;
      if (T1.count.value === 0) {
        if (T1.S) {
          T1.T.V(T1.S);
        } else {
          T1.O.M.V(T1.N);
        }
      }
    }
    var r1 = {};
    var f0 = undefined;
    function T0(T1) {
      throw new f0(T1);
    }
    function r0(T1, b1) {
      if (!b1.O || !b1.N) {
        T0("makeClassHandle requires ptr and ptrType");
      }
      if (!!b1.T != !!b1.S) {
        T0("Both smartPtrType and smartPtr must be specified");
      }
      b1.count = {
        value: 1
      };
      return MA(Object.create(T1, {
        L: {
          value: b1
        }
      }));
    }
    function MA(T1) {
      if (typeof FinalizationRegistry == "undefined") {
        MA = b1 => b1;
        return T1;
      } else {
        $0 = new FinalizationRegistry(b1 => {
          C1(b1.L);
        });
        MA = b1 => {
          var w0 = b1.L;
          if (w0.S) {
            $0.register(b1, {
              L: w0
            }, b1);
          }
          return b1;
        };
        B0 = b1 => {
          $0.unregister(b1);
        };
        return MA(T1);
      }
    }
    var FA = {};
    function vA(T1) {
      while (T1.length) {
        var b1 = T1.pop();
        T1.pop()(b1);
      }
    }
    function fA(T1) {
      return this.fromWireType(N[T1 >> 2]);
    }
    var QB = {};
    var Q5 = {};
    function mA(T1, b1, w0) {
      function _0(o0) {
        if ((o0 = w0(o0)).length !== T1.length) {
          T0("Mismatched type converter count");
        }
        for (var YA = 0; YA < T1.length; ++YA) {
          B2(T1[YA], o0[YA]);
        }
      }
      T1.forEach(function (o0) {
        Q5[o0] = b1;
      });
      var U0 = Array(b1.length);
      var g0 = [];
      var VA = 0;
      b1.forEach((o0, YA) => {
        if (y1.hasOwnProperty(o0)) {
          U0[YA] = y1[o0];
        } else {
          g0.push(o0);
          if (!QB.hasOwnProperty(o0)) {
            QB[o0] = [];
          }
          QB[o0].push(() => {
            U0[YA] = y1[o0];
            if (++VA === g0.length) {
              _0(U0);
            }
          });
        }
      });
      if (g0.length === 0) {
        _0(U0);
      }
    }
    function Z2(T1) {
      switch (T1) {
        case 1:
          return 0;
        case 2:
          return 1;
        case 4:
          return 2;
        case 8:
          return 3;
        default:
          throw TypeError("Unknown type size: " + T1);
      }
    }
    function B2(T1, b1, w0 = {}) {
      if (!("argPackAdvance" in b1)) {
        throw TypeError("registerType registeredInstance requires argPackAdvance");
      }
      var _0 = b1.name;
      if (!T1) {
        H1("type \"" + _0 + "\" must have a positive integer typeid pointer");
      }
      if (y1.hasOwnProperty(T1)) {
        if (w0.ta) {
          return;
        }
        H1("Cannot register type '" + _0 + "' twice");
      }
      y1[T1] = b1;
      delete Q5[T1];
      if (QB.hasOwnProperty(T1)) {
        b1 = QB[T1];
        delete QB[T1];
        b1.forEach(U0 => U0());
      }
    }
    function F2(T1) {
      H1(T1.L.O.M.name + " instance already deleted");
    }
    function bA() {}
    function T2(T1, b1, w0) {
      if (T1[b1].R === undefined) {
        var _0 = T1[b1];
        T1[b1] = function () {
          if (!T1[b1].R.hasOwnProperty(arguments.length)) {
            H1("Function '" + w0 + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + T1[b1].R + ")!");
          }
          return T1[b1].R[arguments.length].apply(this, arguments);
        };
        T1[b1].R = [];
        T1[b1].R[_0.Y] = _0;
      }
    }
    function dB(T1, b1, w0, _0, U0, g0, VA, o0) {
      this.name = T1;
      this.constructor = b1;
      this.W = w0;
      this.V = _0;
      this.P = U0;
      this.oa = g0;
      this.aa = VA;
      this.ma = o0;
      this.ia = [];
    }
    function x4(T1, b1, w0) {
      while (b1 !== w0) {
        if (!b1.aa) {
          H1("Expected null or instance of " + w0.name + ", got an instance of " + b1.name);
        }
        T1 = b1.aa(T1);
        b1 = b1.P;
      }
      return T1;
    }
    function $6(T1, b1) {
      if (b1 === null) {
        if (this.da) {
          H1("null is not a valid " + this.name);
        }
        return 0;
      } else {
        if (!b1.L) {
          H1("Cannot pass \"" + N6(b1) + "\" as a " + this.name);
        }
        if (!b1.L.N) {
          H1("Cannot pass deleted object as a pointer of type " + this.name);
        }
        return x4(b1.L.N, b1.L.O.M, this.M);
      }
    }
    function r8(T1, b1) {
      if (b1 === null) {
        if (this.da) {
          H1("null is not a valid " + this.name);
        }
        if (this.ca) {
          var w0 = this.ea();
          if (T1 !== null) {
            T1.push(this.V, w0);
          }
          return w0;
        }
        return 0;
      }
      if (!b1.L) {
        H1("Cannot pass \"" + N6(b1) + "\" as a " + this.name);
      }
      if (!b1.L.N) {
        H1("Cannot pass deleted object as a pointer of type " + this.name);
      }
      if (!this.ba && b1.L.O.ba) {
        H1("Cannot convert argument of type " + (b1.L.T ? b1.L.T.name : b1.L.O.name) + " to parameter type " + this.name);
      }
      w0 = x4(b1.L.N, b1.L.O.M, this.M);
      if (this.ca) {
        if (b1.L.S === undefined) {
          H1("Passing raw pointer to smart pointer is illegal");
        }
        switch (this.Aa) {
          case 0:
            if (b1.L.T === this) {
              w0 = b1.L.S;
            } else {
              H1("Cannot convert argument of type " + (b1.L.T ? b1.L.T.name : b1.L.O.name) + " to parameter type " + this.name);
            }
            break;
          case 1:
            w0 = b1.L.S;
            break;
          case 2:
            if (b1.L.T === this) {
              w0 = b1.L.S;
            } else {
              var _0 = b1.clone();
              w0 = this.wa(w0, k1(function () {
                _0.delete();
              }));
              if (T1 !== null) {
                T1.push(this.V, w0);
              }
            }
            break;
          default:
            H1("Unsupporting sharing policy");
        }
      }
      return w0;
    }
    function EB(T1, b1) {
      if (b1 === null) {
        if (this.da) {
          H1("null is not a valid " + this.name);
        }
        return 0;
      } else {
        if (!b1.L) {
          H1("Cannot pass \"" + N6(b1) + "\" as a " + this.name);
        }
        if (!b1.L.N) {
          H1("Cannot pass deleted object as a pointer of type " + this.name);
        }
        if (b1.L.O.ba) {
          H1("Cannot convert argument of type " + b1.L.O.name + " to parameter type " + this.name);
        }
        return x4(b1.L.N, b1.L.O.M, this.M);
      }
    }
    function w6(T1, b1, w0, _0) {
      this.name = T1;
      this.M = b1;
      this.da = w0;
      this.ba = _0;
      this.ca = false;
      this.V = this.wa = this.ea = this.ja = this.Aa = this.va = undefined;
      if (b1.P !== undefined) {
        this.toWireType = r8;
      } else {
        this.toWireType = _0 ? $6 : EB;
        this.U = null;
      }
    }
    var H3 = [];
    function p6(T1) {
      var b1 = H3[T1];
      if (!b1) {
        if (T1 >= H3.length) {
          H3.length = T1 + 1;
        }
        H3[T1] = b1 = _.get(T1);
      }
      return b1;
    }
    function q6(T1, b1) {
      var w0;
      var _0;
      var U0 = (T1 = H0(T1)).includes("j") ? (w0 = T1, _0 = [], function () {
        _0.length = 0;
        Object.assign(_0, arguments);
        if (w0.includes("j")) {
          var g0 = J["dynCall_" + w0];
          g0 = _0 && _0.length ? g0.apply(null, [b1].concat(_0)) : g0.call(null, b1);
        } else {
          g0 = p6(b1).apply(null, _0);
        }
        return g0;
      }) : p6(b1);
      if (typeof U0 != "function") {
        H1("unknown function pointer with signature " + T1 + ": " + b1);
      }
      return U0;
    }
    var F8 = undefined;
    function z3(T1, b1) {
      var w0 = [];
      var _0 = {};
      b1.forEach(function U0(g0) {
        if (!_0[g0] && !y1[g0]) {
          if (Q5[g0]) {
            Q5[g0].forEach(U0);
          } else {
            w0.push(g0);
            _0[g0] = true;
          }
        }
      });
      throw new F8(T1 + ": " + w0.map(s1).join([", "]));
    }
    function c7(T1, b1, w0, _0, U0) {
      var g0 = b1.length;
      if (g0 < 2) {
        H1("argTypes array size mismatch! Must at least get return value and 'this' types!");
      }
      var VA = b1[1] !== null && w0 !== null;
      var o0 = false;
      for (w0 = 1; w0 < b1.length; ++w0) {
        if (b1[w0] !== null && b1[w0].U === undefined) {
          o0 = true;
          break;
        }
      }
      var YA = b1[0].name !== "void";
      var t0 = g0 - 2;
      var HA = Array(t0);
      var $B = [];
      var O2 = [];
      return function () {
        if (arguments.length !== t0) {
          H1("function " + T1 + " called with " + arguments.length + " arguments, expected " + t0 + " args!");
        }
        O2.length = 0;
        $B.length = VA ? 2 : 1;
        $B[0] = U0;
        if (VA) {
          var P2 = b1[1].toWireType(O2, this);
          $B[1] = P2;
        }
        for (var U1 = 0; U1 < t0; ++U1) {
          HA[U1] = b1[U1 + 2].toWireType(O2, arguments[U1]);
          $B.push(HA[U1]);
        }
        U1 = _0.apply(null, $B);
        if (o0) {
          vA(O2);
        } else {
          for (var A0 = VA ? 1 : 2; A0 < b1.length; A0++) {
            var u1 = A0 === 1 ? P2 : HA[A0 - 2];
            if (b1[A0].U !== null) {
              b1[A0].U(u1);
            }
          }
        }
        if (YA) {
          return b1[0].fromWireType(U1);
        } else {
          return undefined;
        }
      };
    }
    function D3(T1, b1) {
      var w0 = [];
      for (var _0 = 0; _0 < T1; _0++) {
        w0.push(T[b1 + _0 * 4 >> 2]);
      }
      return w0;
    }
    function g9(T1) {
      if (T1 > 4 && --n1[T1].fa == 0) {
        n1[T1] = undefined;
        Y0.push(T1);
      }
    }
    function N6(T1) {
      if (T1 === null) {
        return "null";
      }
      var b1 = typeof T1;
      if (b1 === "object" || b1 === "array" || b1 === "function") {
        return T1.toString();
      } else {
        return "" + T1;
      }
    }
    function o8(T1, b1) {
      var w0 = "";
      for (var _0 = 0; !(_0 >= b1 / 2); ++_0) {
        var U0 = w[T1 + _0 * 2 >> 1];
        if (U0 == 0) {
          break;
        }
        w0 += String.fromCharCode(U0);
      }
      return w0;
    }
    function V2(T1, b1, w0 = 2147483647) {
      if (w0 < 2) {
        return 0;
      }
      w0 -= 2;
      var _0 = b1;
      w0 = w0 < T1.length * 2 ? w0 / 2 : T1.length;
      for (var U0 = 0; U0 < w0; ++U0) {
        w[b1 >> 1] = T1.charCodeAt(U0);
        b1 += 2;
      }
      w[b1 >> 1] = 0;
      return b1 - _0;
    }
    function p1(T1) {
      return T1.length * 2;
    }
    function q1(T1, b1) {
      for (var w0 = 0, _0 = ""; !(w0 >= b1 / 4);) {
        var U0 = N[T1 + w0 * 4 >> 2];
        if (U0 == 0) {
          break;
        }
        ++w0;
        if (U0 >= 65536) {
          U0 -= 65536;
          _0 += String.fromCharCode(U0 >> 10 | 55296, U0 & 1023 | 56320);
        } else {
          _0 += String.fromCharCode(U0);
        }
      }
      return _0;
    }
    function Q0(T1, b1, w0 = 2147483647) {
      if (w0 < 4) {
        return 0;
      }
      var _0 = b1;
      w0 = _0 + w0 - 4;
      for (var U0 = 0; U0 < T1.length; ++U0) {
        var g0 = T1.charCodeAt(U0);
        if (g0 >= 55296 && g0 <= 57343) {
          g0 = 65536 + ((g0 & 1023) << 10) | T1.charCodeAt(++U0) & 1023;
        }
        N[b1 >> 2] = g0;
        if ((b1 += 4) + 4 > w0) {
          break;
        }
      }
      N[b1 >> 2] = 0;
      return b1 - _0;
    }
    function h0(T1) {
      var b1 = 0;
      for (var w0 = 0; w0 < T1.length; ++w0) {
        var _0 = T1.charCodeAt(w0);
        if (_0 >= 55296 && _0 <= 57343) {
          ++w0;
        }
        b1 += 4;
      }
      return b1;
    }
    var d0 = {};
    function nA(T1) {
      var b1 = d0[T1];
      if (b1 === undefined) {
        return H0(T1);
      } else {
        return b1;
      }
    }
    var ZB = [];
    var OQ = [];
    var q9 = [null, [], []];
    q0 = J.BindingError = R0("BindingError");
    J.count_emval_handles = function () {
      var T1 = 0;
      for (var b1 = 5; b1 < n1.length; ++b1) {
        if (n1[b1] !== undefined) {
          ++T1;
        }
      }
      return T1;
    };
    J.get_first_emval = function () {
      for (var T1 = 5; T1 < n1.length; ++T1) {
        if (n1[T1] !== undefined) {
          return n1[T1];
        }
      }
      return null;
    };
    I0 = J.PureVirtualError = R0("PureVirtualError");
    var A4 = Array(256);
    for (var HQ = 0; HQ < 256; ++HQ) {
      A4[HQ] = String.fromCharCode(HQ);
    }
    F0 = A4;
    J.getInheritedInstanceCount = function () {
      return Object.keys(h1).length;
    };
    J.getLiveInheritedInstances = function () {
      var T1;
      var b1 = [];
      for (T1 in h1) {
        if (h1.hasOwnProperty(T1)) {
          b1.push(h1[T1]);
        }
      }
      return b1;
    };
    J.flushPendingDeletes = G1;
    J.setDelayFunction = function (T1) {
      F1 = T1;
      if (A1.length && F1) {
        F1(G1);
      }
    };
    f0 = J.InternalError = R0("InternalError");
    bA.prototype.isAliasOf = function (T1) {
      if (!(this instanceof bA) || !(T1 instanceof bA)) {
        return false;
      }
      var b1 = this.L.O.M;
      var w0 = this.L.N;
      var _0 = T1.L.O.M;
      for (T1 = T1.L.N; b1.P;) {
        w0 = b1.aa(w0);
        b1 = b1.P;
      }
      while (_0.P) {
        T1 = _0.aa(T1);
        _0 = _0.P;
      }
      return b1 === _0 && w0 === T1;
    };
    bA.prototype.clone = function () {
      if (!this.L.N) {
        F2(this);
      }
      if (this.L.$) {
        this.L.count.value += 1;
        return this;
      }
      var T1 = MA;
      var b1 = Object;
      var w0 = b1.create;
      var _0 = Object.getPrototypeOf(this);
      var U0 = this.L;
      T1 = T1(w0.call(b1, _0, {
        L: {
          value: {
            count: U0.count,
            Z: U0.Z,
            $: U0.$,
            N: U0.N,
            O: U0.O,
            S: U0.S,
            T: U0.T
          }
        }
      }));
      T1.L.count.value += 1;
      T1.L.Z = false;
      return T1;
    };
    bA.prototype.delete = function () {
      if (!this.L.N) {
        F2(this);
      }
      if (this.L.Z && !this.L.$) {
        H1("Object already scheduled for deletion");
      }
      B0(this);
      C1(this.L);
      if (!this.L.$) {
        this.L.S = undefined;
        this.L.N = undefined;
      }
    };
    bA.prototype.isDeleted = function () {
      return !this.L.N;
    };
    bA.prototype.deleteLater = function () {
      if (!this.L.N) {
        F2(this);
      }
      if (this.L.Z && !this.L.$) {
        H1("Object already scheduled for deletion");
      }
      A1.push(this);
      if (A1.length === 1 && F1) {
        F1(G1);
      }
      this.L.Z = true;
      return this;
    };
    w6.prototype.pa = function (T1) {
      if (this.ja) {
        T1 = this.ja(T1);
      }
      return T1;
    };
    w6.prototype.ga = function (T1) {
      if (this.V) {
        this.V(T1);
      }
    };
    w6.prototype.argPackAdvance = 8;
    w6.prototype.readValueFromPointer = fA;
    w6.prototype.deleteObject = function (T1) {
      if (T1 !== null) {
        T1.delete();
      }
    };
    w6.prototype.fromWireType = function (T1) {
      function b1() {
        if (this.ca) {
          return r0(this.M.W, {
            O: this.va,
            N: _0,
            T: this,
            S: T1
          });
        } else {
          return r0(this.M.W, {
            O: this,
            N: T1
          });
        }
      }
      var w0;
      var _0 = this.pa(T1);
      if (!_0) {
        this.ga(T1);
        return null;
      }
      var U0 = h1[N1(this.M, _0)];
      if (U0 !== undefined) {
        if (U0.L.count.value === 0) {
          U0.L.N = _0;
          U0.L.S = T1;
          return U0.clone();
        } else {
          U0 = U0.clone();
          this.ga(T1);
          return U0;
        }
      }
      if (!(U0 = r1[U0 = this.M.oa(_0)])) {
        return b1.call(this);
      }
      U0 = this.ba ? U0.ka : U0.pointerType;
      var g0 = function VA(o0, YA, t0) {
        if (YA === t0) {
          return o0;
        } else if (t0.P === undefined) {
          return null;
        } else if ((o0 = VA(o0, YA, t0.P)) === null) {
          return null;
        } else {
          return t0.ma(o0);
        }
      }(_0, this.M, U0.M);
      if (g0 === null) {
        return b1.call(this);
      } else if (this.ca) {
        return r0(U0.M.W, {
          O: U0,
          N: g0,
          T: this,
          S: T1
        });
      } else {
        return r0(U0.M.W, {
          O: U0,
          N: g0
        });
      }
    };
    F8 = J.UnboundTypeError = R0("UnboundTypeError");
    var D4 = {
      q: function (T1, b1, w0) {
        T1 = H0(T1);
        b1 = l1(b1, "wrapper");
        w0 = m1(w0);
        var _0 = [].slice;
        var U0 = b1.M;
        var g0 = U0.W;
        var VA = U0.P.W;
        var o0 = U0.P.constructor;
        T1 = P1(T1, function () {
          U0.P.ia.forEach(function (t0) {
            if (this[t0] === VA[t0]) {
              throw new I0("Pure virtual function " + t0 + " must be implemented in JavaScript");
            }
          }.bind(this));
          Object.defineProperty(this, "__parent", {
            value: g0
          });
          this.__construct.apply(this, _0.call(arguments));
        });
        g0.__construct = function () {
          if (this === g0) {
            H1("Pass correct 'this' to __construct");
          }
          var t0 = o0.implement.apply(undefined, [this].concat(_0.call(arguments)));
          B0(t0);
          var HA = t0.L;
          t0.notifyOnDestruction();
          HA.$ = true;
          Object.defineProperties(this, {
            L: {
              value: HA
            }
          });
          MA(this);
          t0 = N1(U0, t0 = HA.N);
          if (h1.hasOwnProperty(t0)) {
            H1("Tried to register registered instance: " + t0);
          } else {
            h1[t0] = this;
          }
        };
        g0.__destruct = function () {
          if (this === g0) {
            H1("Pass correct 'this' to __destruct");
          }
          B0(this);
          var t0 = this.L.N;
          t0 = N1(U0, t0);
          if (h1.hasOwnProperty(t0)) {
            delete h1[t0];
          } else {
            H1("Tried to unregister unregistered instance: " + t0);
          }
        };
        T1.prototype = Object.create(g0);
        for (var YA in w0) {
          T1.prototype[YA] = w0[YA];
        }
        return k1(T1);
      },
      l: function (T1) {
        var b1 = FA[T1];
        delete FA[T1];
        var {
          ea: w0,
          V: _0,
          ha: U0
        } = b1;
        mA([T1], U0.map(g0 => g0.sa).concat(U0.map(g0 => g0.ya)), g0 => {
          var VA = {};
          U0.forEach((o0, YA) => {
            var t0 = g0[YA];
            var HA = o0.qa;
            var $B = o0.ra;
            var O2 = g0[YA + U0.length];
            var P2 = o0.xa;
            var U1 = o0.za;
            VA[o0.na] = {
              read: A0 => t0.fromWireType(HA($B, A0)),
              write: (A0, u1) => {
                var D0 = [];
                P2(U1, A0, O2.toWireType(D0, u1));
                vA(D0);
              }
            };
          });
          return [{
            name: b1.name,
            fromWireType: function (o0) {
              var YA;
              var t0 = {};
              for (YA in VA) {
                t0[YA] = VA[YA].read(o0);
              }
              _0(o0);
              return t0;
            },
            toWireType: function (o0, YA) {
              for (var t0 in VA) {
                if (!(t0 in YA)) {
                  throw TypeError("Missing field:  \"" + t0 + "\"");
                }
              }
              var HA = w0();
              for (t0 in VA) {
                VA[t0].write(HA, YA[t0]);
              }
              if (o0 !== null) {
                o0.push(_0, HA);
              }
              return HA;
            },
            argPackAdvance: 8,
            readValueFromPointer: fA,
            U: _0
          }];
        });
      },
      v: function () {},
      B: function (T1, b1, w0, _0, U0) {
        var g0 = Z2(w0);
        B2(T1, {
          name: b1 = H0(b1),
          fromWireType: function (VA) {
            return !!VA;
          },
          toWireType: function (VA, o0) {
            if (o0) {
              return _0;
            } else {
              return U0;
            }
          },
          argPackAdvance: 8,
          readValueFromPointer: function (VA) {
            if (w0 === 1) {
              var o0 = D;
            } else if (w0 === 2) {
              o0 = w;
            } else if (w0 === 4) {
              o0 = N;
            } else {
              throw TypeError("Unknown boolean type size: " + b1);
            }
            return this.fromWireType(o0[VA >> g0]);
          },
          U: null
        });
      },
      h: function (T1, b1, w0, _0, U0, g0, VA, o0, YA, t0, HA, $B, O2) {
        HA = H0(HA);
        g0 = q6(U0, g0);
        o0 &&= q6(VA, o0);
        t0 &&= q6(YA, t0);
        O2 = q6($B, O2);
        var P2;
        var U1 = I1(HA);
        P2 = function () {
          z3("Cannot construct " + HA + " due to unbound types", [_0]);
        };
        if (J.hasOwnProperty(U1)) {
          H1("Cannot register public name '" + U1 + "' twice");
          T2(J, U1, U1);
          if (J.hasOwnProperty(undefined)) {
            H1("Cannot register multiple overloads of a function with the same number of arguments (undefined)!");
          }
          J[U1].R[undefined] = P2;
        } else {
          J[U1] = P2;
        }
        mA([T1, b1, w0], _0 ? [_0] : [], function (A0) {
          A0 = A0[0];
          if (_0) {
            var u1;
            var D0 = A0.M;
            var O0 = D0.W;
          } else {
            O0 = bA.prototype;
          }
          A0 = P1(U1, function () {
            if (Object.getPrototypeOf(this) !== N0) {
              throw new q0("Use 'new' to construct " + HA);
            }
            if (QA.X === undefined) {
              throw new q0(HA + " has no accessible constructor");
            }
            var JA = QA.X[arguments.length];
            if (JA === undefined) {
              throw new q0("Tried to invoke ctor of " + HA + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(QA.X).toString() + ") parameters instead!");
            }
            return JA.apply(this, arguments);
          });
          var N0 = Object.create(O0, {
            constructor: {
              value: A0
            }
          });
          A0.prototype = N0;
          var QA = new dB(HA, A0, N0, O2, D0, g0, o0, t0);
          D0 = new w6(HA, QA, true, false);
          O0 = new w6(HA + "*", QA, false, false);
          var UA = new w6(HA + " const*", QA, false, true);
          r1[T1] = {
            pointerType: O0,
            ka: UA
          };
          u1 = A0;
          if (!J.hasOwnProperty(U1)) {
            T0("Replacing nonexistant public symbol");
          }
          J[U1] = u1;
          J[U1].Y = undefined;
          return [D0, O0, UA];
        });
      },
      d: function (T1, b1, w0, _0, U0, g0, VA) {
        var o0 = D3(w0, _0);
        b1 = H0(b1);
        g0 = q6(U0, g0);
        mA([], [T1], function (YA) {
          function t0() {
            z3("Cannot call " + HA + " due to unbound types", o0);
          }
          var HA = (YA = YA[0]).name + "." + b1;
          if (b1.startsWith("@@")) {
            b1 = Symbol[b1.substring(2)];
          }
          var $B = YA.M.constructor;
          if ($B[b1] === undefined) {
            t0.Y = w0 - 1;
            $B[b1] = t0;
          } else {
            T2($B, b1, HA);
            $B[b1].R[w0 - 1] = t0;
          }
          mA([], o0, function (O2) {
            O2 = c7(HA, [O2[0], null].concat(O2.slice(1)), null, g0, VA);
            if ($B[b1].R === undefined) {
              O2.Y = w0 - 1;
              $B[b1] = O2;
            } else {
              $B[b1].R[w0 - 1] = O2;
            }
            return [];
          });
          return [];
        });
      },
      p: function (T1, b1, w0, _0, U0, g0) {
        if (!(b1 > 0)) {
          m();
        }
        var VA = D3(b1, w0);
        U0 = q6(_0, U0);
        mA([], [T1], function (o0) {
          var YA = "constructor " + (o0 = o0[0]).name;
          if (o0.M.X === undefined) {
            o0.M.X = [];
          }
          if (o0.M.X[b1 - 1] !== undefined) {
            throw new q0("Cannot register multiple constructors with identical number of parameters (" + (b1 - 1) + ") for class '" + o0.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
          }
          o0.M.X[b1 - 1] = () => {
            z3("Cannot construct " + o0.name + " due to unbound types", VA);
          };
          mA([], VA, function (t0) {
            t0.splice(1, 0, null);
            o0.M.X[b1 - 1] = c7(YA, t0, null, U0, g0);
            return [];
          });
          return [];
        });
      },
      a: function (T1, b1, w0, _0, U0, g0, VA, o0) {
        var YA = D3(w0, _0);
        b1 = H0(b1);
        g0 = q6(U0, g0);
        mA([], [T1], function (t0) {
          function HA() {
            z3("Cannot call " + $B + " due to unbound types", YA);
          }
          var $B = (t0 = t0[0]).name + "." + b1;
          if (b1.startsWith("@@")) {
            b1 = Symbol[b1.substring(2)];
          }
          if (o0) {
            t0.M.ia.push(b1);
          }
          var O2 = t0.M.W;
          var P2 = O2[b1];
          if (P2 === undefined || P2.R === undefined && P2.className !== t0.name && P2.Y === w0 - 2) {
            HA.Y = w0 - 2;
            HA.className = t0.name;
            O2[b1] = HA;
          } else {
            T2(O2, b1, $B);
            O2[b1].R[w0 - 2] = HA;
          }
          mA([], YA, function (U1) {
            U1 = c7($B, U1, t0, g0, VA);
            if (O2[b1].R === undefined) {
              U1.Y = w0 - 2;
              O2[b1] = U1;
            } else {
              O2[b1].R[w0 - 2] = U1;
            }
            return [];
          });
          return [];
        });
      },
      A: function (T1, b1) {
        B2(T1, {
          name: b1 = H0(b1),
          fromWireType: function (w0) {
            var _0 = m1(w0);
            g9(w0);
            return _0;
          },
          toWireType: function (w0, _0) {
            return k1(_0);
          },
          argPackAdvance: 8,
          readValueFromPointer: fA,
          U: null
        });
      },
      n: function (T1, b1, w0) {
        w0 = Z2(w0);
        B2(T1, {
          name: b1 = H0(b1),
          fromWireType: function (_0) {
            return _0;
          },
          toWireType: function (_0, U0) {
            return U0;
          },
          argPackAdvance: 8,
          readValueFromPointer: function (_0, U0) {
            switch (U0) {
              case 2:
                return function (g0) {
                  return this.fromWireType(M[g0 >> 2]);
                };
              case 3:
                return function (g0) {
                  return this.fromWireType(P[g0 >> 3]);
                };
              default:
                throw TypeError("Unknown float type: " + _0);
            }
          }(b1, w0),
          U: null
        });
      },
      e: function (T1, b1, w0, _0, U0) {
        b1 = H0(b1);
        if (U0 === -1) {
          U0 = 4294967295;
        }
        U0 = Z2(w0);
        var g0 = o0 => o0;
        if (_0 === 0) {
          var VA = 32 - w0 * 8;
          g0 = o0 => o0 << VA >>> VA;
        }
        w0 = b1.includes("unsigned") ? function (o0, YA) {
          return YA >>> 0;
        } : function (o0, YA) {
          return YA;
        };
        B2(T1, {
          name: b1,
          fromWireType: g0,
          toWireType: w0,
          argPackAdvance: 8,
          readValueFromPointer: function (o0, YA, t0) {
            switch (YA) {
              case 0:
                if (t0) {
                  return function (HA) {
                    return D[HA];
                  };
                } else {
                  return function (HA) {
                    return C[HA];
                  };
                }
              case 1:
                if (t0) {
                  return function (HA) {
                    return w[HA >> 1];
                  };
                } else {
                  return function (HA) {
                    return L[HA >> 1];
                  };
                }
              case 2:
                if (t0) {
                  return function (HA) {
                    return N[HA >> 2];
                  };
                } else {
                  return function (HA) {
                    return T[HA >> 2];
                  };
                }
              default:
                throw TypeError("Unknown integer type: " + o0);
            }
          }(b1, U0, _0 !== 0),
          U: null
        });
      },
      b: function (T1, b1, w0) {
        function _0(g0) {
          g0 >>= 2;
          var VA = T;
          return new U0(VA.buffer, VA[g0 + 1], VA[g0]);
        }
        var U0 = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][b1];
        B2(T1, {
          name: w0 = H0(w0),
          fromWireType: _0,
          argPackAdvance: 8,
          readValueFromPointer: _0
        }, {
          ta: true
        });
      },
      o: function (T1, b1) {
        var w0 = (b1 = H0(b1)) === "std::string";
        B2(T1, {
          name: b1,
          fromWireType: function (_0) {
            var U0 = T[_0 >> 2];
            var g0 = _0 + 4;
            if (w0) {
              var VA = g0;
              for (var o0 = 0; o0 <= U0; ++o0) {
                var YA = g0 + o0;
                if (o0 == U0 || C[YA] == 0) {
                  VA = VA ? H(C, VA, YA - VA) : "";
                  if (t0 === undefined) {
                    var t0 = VA;
                  } else {
                    t0 += "\0" + VA;
                  }
                  VA = YA + 1;
                }
              }
            } else {
              o0 = 0;
              t0 = Array(U0);
              for (; o0 < U0; ++o0) {
                t0[o0] = String.fromCharCode(C[g0 + o0]);
              }
              t0 = t0.join("");
            }
            GQ(_0);
            return t0;
          },
          toWireType: function (_0, U0) {
            if (U0 instanceof ArrayBuffer) {
              U0 = new Uint8Array(U0);
            }
            var g0;
            var VA = typeof U0 == "string";
            if (!VA && !(U0 instanceof Uint8Array) && !(U0 instanceof Uint8ClampedArray) && !(U0 instanceof Int8Array)) {
              H1("Cannot pass non-string to std::string");
            }
            if (w0 && VA) {
              var o0 = 0;
              for (g0 = 0; g0 < U0.length; ++g0) {
                var YA = U0.charCodeAt(g0);
                if (YA <= 127) {
                  o0++;
                } else if (YA <= 2047) {
                  o0 += 2;
                } else if (YA >= 55296 && YA <= 57343) {
                  o0 += 4;
                  ++g0;
                } else {
                  o0 += 3;
                }
              }
              g0 = o0;
            } else {
              g0 = U0.length;
            }
            YA = (o0 = K9(4 + g0 + 1)) + 4;
            T[o0 >> 2] = g0;
            if (w0 && VA) {
              VA = YA;
              YA = g0 + 1;
              g0 = C;
              if (YA > 0) {
                YA = VA + YA - 1;
                for (var t0 = 0; t0 < U0.length; ++t0) {
                  var HA = U0.charCodeAt(t0);
                  if (HA >= 55296 && HA <= 57343) {
                    HA = 65536 + ((HA & 1023) << 10) | U0.charCodeAt(++t0) & 1023;
                  }
                  if (HA <= 127) {
                    if (VA >= YA) {
                      break;
                    }
                    g0[VA++] = HA;
                  } else {
                    if (HA <= 2047) {
                      if (VA + 1 >= YA) {
                        break;
                      }
                      g0[VA++] = HA >> 6 | 192;
                    } else {
                      if (HA <= 65535) {
                        if (VA + 2 >= YA) {
                          break;
                        }
                        g0[VA++] = HA >> 12 | 224;
                      } else {
                        if (VA + 3 >= YA) {
                          break;
                        }
                        g0[VA++] = HA >> 18 | 240;
                        g0[VA++] = HA >> 12 & 63 | 128;
                      }
                      g0[VA++] = HA >> 6 & 63 | 128;
                    }
                    g0[VA++] = HA & 63 | 128;
                  }
                }
                g0[VA] = 0;
              }
            } else if (VA) {
              for (VA = 0; VA < g0; ++VA) {
                if ((t0 = U0.charCodeAt(VA)) > 255) {
                  GQ(YA);
                  H1("String has UTF-16 code units that do not fit in 8 bits");
                }
                C[YA + VA] = t0;
              }
            } else {
              for (VA = 0; VA < g0; ++VA) {
                C[YA + VA] = U0[VA];
              }
            }
            if (_0 !== null) {
              _0.push(GQ, o0);
            }
            return o0;
          },
          argPackAdvance: 8,
          readValueFromPointer: fA,
          U: function (_0) {
            GQ(_0);
          }
        });
      },
      k: function (T1, b1, w0) {
        w0 = H0(w0);
        if (b1 === 2) {
          var _0 = o8;
          var U0 = V2;
          var g0 = p1;
          var VA = () => L;
          var o0 = 1;
        } else if (b1 === 4) {
          _0 = q1;
          U0 = Q0;
          g0 = h0;
          VA = () => T;
          o0 = 2;
        }
        B2(T1, {
          name: w0,
          fromWireType: function (YA) {
            var t0;
            for (var HA = T[YA >> 2], $B = VA(), O2 = YA + 4, P2 = 0; P2 <= HA; ++P2) {
              var U1 = YA + 4 + P2 * b1;
              if (P2 == HA || $B[U1 >> o0] == 0) {
                O2 = _0(O2, U1 - O2);
                if (t0 === undefined) {
                  t0 = O2;
                } else {
                  t0 += "\0" + O2;
                }
                O2 = U1 + b1;
              }
            }
            GQ(YA);
            return t0;
          },
          toWireType: function (YA, t0) {
            if (typeof t0 != "string") {
              H1("Cannot pass non-string to C++ string type " + w0);
            }
            var HA = g0(t0);
            var $B = K9(4 + HA + b1);
            T[$B >> 2] = HA >> o0;
            U0(t0, $B + 4, HA + b1);
            if (YA !== null) {
              YA.push(GQ, $B);
            }
            return $B;
          },
          argPackAdvance: 8,
          readValueFromPointer: fA,
          U: function (YA) {
            GQ(YA);
          }
        });
      },
      m: function (T1, b1, w0, _0, U0, g0) {
        FA[T1] = {
          name: H0(b1),
          ea: q6(w0, _0),
          V: q6(U0, g0),
          ha: []
        };
      },
      c: function (T1, b1, w0, _0, U0, g0, VA, o0, YA, t0) {
        FA[T1].ha.push({
          na: H0(b1),
          sa: w0,
          qa: q6(_0, U0),
          ra: g0,
          ya: VA,
          xa: q6(o0, YA),
          za: t0
        });
      },
      C: function (T1, b1) {
        B2(T1, {
          ua: true,
          name: b1 = H0(b1),
          argPackAdvance: 0,
          fromWireType: function () {},
          toWireType: function () {}
        });
      },
      t: function (T1, b1, w0, _0, U0) {
        T1 = ZB[T1];
        b1 = m1(b1);
        w0 = nA(w0);
        var g0 = [];
        T[_0 >> 2] = k1(g0);
        return T1(b1, w0, g0, U0);
      },
      j: function (T1, b1, w0, _0) {
        T1 = ZB[T1];
        T1(b1 = m1(b1), w0 = nA(w0), null, _0);
      },
      f: g9,
      g: function (T1, b1) {
        var w0;
        var _0;
        var U0 = function (YA, t0) {
          var HA = Array(YA);
          for (var $B = 0; $B < YA; ++$B) {
            HA[$B] = l1(T[t0 + $B * 4 >> 2], "parameter " + $B);
          }
          return HA;
        }(T1, b1);
        var g0 = U0[0];
        var VA = OQ[b1 = g0.name + "_$" + U0.slice(1).map(function (YA) {
          return YA.name;
        }).join("_") + "$"];
        if (VA !== undefined) {
          return VA;
        }
        var o0 = Array(T1 - 1);
        w0 = (YA, t0, HA, $B) => {
          var O2 = 0;
          for (var P2 = 0; P2 < T1 - 1; ++P2) {
            o0[P2] = U0[P2 + 1].readValueFromPointer($B + O2);
            O2 += U0[P2 + 1].argPackAdvance;
          }
          P2 = 0;
          YA = YA[t0].apply(YA, o0);
          for (; P2 < T1 - 1; ++P2) {
            if (U0[P2 + 1].la) {
              U0[P2 + 1].la(o0[P2]);
            }
          }
          if (!g0.ua) {
            return g0.toWireType(HA, YA);
          }
        };
        _0 = ZB.length;
        ZB.push(w0);
        VA = _0;
        return OQ[b1] = VA;
      },
      r: function (T1) {
        if (T1 > 4) {
          n1[T1].fa += 1;
        }
      },
      s: function (T1) {
        vA(m1(T1));
        g9(T1);
      },
      i: function () {
        m("");
      },
      x: function (T1, b1, w0) {
        C.copyWithin(T1, b1, b1 + w0);
      },
      w: function (T1) {
        var b1 = C.length;
        if ((T1 >>>= 0) > 2147483648) {
          return false;
        }
        for (var w0 = 1; w0 <= 4; w0 *= 2) {
          var _0 = b1 * (1 + 0.2 / w0);
          _0 = Math.min(_0, T1 + 100663296);
          var U0 = Math;
          var g0 = U0.min;
          _0 = Math.max(T1, _0);
          _0 += (65536 - _0 % 65536) % 65536;
          A: {
            var VA = V.buffer;
            try {
              V.grow(g0.call(U0, 2147483648, _0) - VA.byteLength + 65535 >>> 16);
              z();
              var o0 = 1;
              break A;
            } catch (YA) {}
            o0 = undefined;
          }
          if (o0) {
            return true;
          }
        }
        return false;
      },
      z: function () {
        return 52;
      },
      u: function () {
        return 70;
      },
      y: function (T1, b1, w0, _0) {
        var U0 = 0;
        for (var g0 = 0; g0 < w0; g0++) {
          var VA = T[b1 >> 2];
          var o0 = T[b1 + 4 >> 2];
          b1 += 8;
          for (var YA = 0; YA < o0; YA++) {
            var t0 = C[VA + YA];
            var HA = q9[T1];
            if (t0 === 0 || t0 === 10) {
              (T1 === 1 ? I : W)(H(HA, 0));
              HA.length = 0;
            } else {
              HA.push(t0);
            }
          }
          U0 += o0;
        }
        T[_0 >> 2] = U0;
        return 0;
      }
    };
    (function () {
      function T1(U0) {
        J.asm = U0.exports;
        V = J.asm.D;
        z();
        _ = J.asm.I;
        j.unshift(J.asm.E);
        if (--u == 0 && o) {
          U0 = o;
          o = null;
          U0();
        }
      }
      function b1(U0) {
        T1(U0.instance);
      }
      function w0(U0) {
        return (typeof fetch == "function" ? fetch(Q, {
          credentials: "same-origin"
        }).then(function (g0) {
          if (!g0.ok) {
            throw "failed to load wasm binary file at '" + Q + "'";
          }
          return g0.arrayBuffer();
        }).catch(function () {
          return a();
        }) : Promise.resolve().then(function () {
          return a();
        })).then(function (g0) {
          return WebAssembly.instantiate(g0, _0);
        }).then(function (g0) {
          return g0;
        }).then(U0, function (g0) {
          W("failed to asynchronously prepare wasm: " + g0);
          m(g0);
        });
      }
      var _0 = {
        a: D4
      };
      u++;
      if (J.instantiateWasm) {
        try {
          return J.instantiateWasm(_0, T1);
        } catch (U0) {
          W("Module.instantiateWasm callback failed with error: " + U0);
          F(U0);
        }
      }
      (typeof WebAssembly.instantiateStreaming != "function" || S() || typeof fetch != "function" ? w0(b1) : fetch(Q, {
        credentials: "same-origin"
      }).then(function (U0) {
        return WebAssembly.instantiateStreaming(U0, _0).then(b1, function (g0) {
          W("wasm streaming compile failed: " + g0);
          W("falling back to ArrayBuffer instantiation");
          return w0(b1);
        });
      })).catch(F);
    })();
    var v4 = J.___getTypeName = function () {
      return (v4 = J.___getTypeName = J.asm.F).apply(null, arguments);
    };
    function K9() {
      return (K9 = J.asm.H).apply(null, arguments);
    }
    function GQ() {
      return (GQ = J.asm.J).apply(null, arguments);
    }
    function B4() {
      if (!(u > 0)) {
        W1(b);
        if (!(u > 0) && !Z) {
          Z = true;
          J.calledRun = true;
          if (!K) {
            W1(j);
            X(J);
            W1(l);
          }
        }
      }
    }
    J.__embind_initialize_bindings = function () {
      return (J.__embind_initialize_bindings = J.asm.G).apply(null, arguments);
    };
    J.dynCall_jiji = function () {
      return (J.dynCall_jiji = J.asm.K).apply(null, arguments);
    };
    o = function T1() {
      if (!Z) {
        B4();
      }
      if (!Z) {
        o = T1;
      }
    };
    B4();
    return B.ready;
  };
}