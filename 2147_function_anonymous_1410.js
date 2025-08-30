(Ef8, yP2) => {
  function jP2(A) {
    return typeof A !== "undefined" && A !== null;
  }
  function M06(A) {
    return typeof A === "object";
  }
  function O06(A) {
    return Object.prototype.toString.call(A) === "[object Object]";
  }
  function R06(A) {
    return typeof A === "function";
  }
  function T06(A) {
    return typeof A === "boolean";
  }
  function P06(A) {
    return A instanceof Buffer;
  }
  function S06(A) {
    if (jP2(A)) {
      switch (A.constructor) {
        case Uint8Array:
        case Uint8ClampedArray:
        case Int8Array:
        case Uint16Array:
        case Int16Array:
        case Uint32Array:
        case Int32Array:
        case Float32Array:
        case Float64Array:
          return true;
      }
    }
    return false;
  }
  function j06(A) {
    return A instanceof ArrayBuffer;
  }
  function y06(A) {
    return typeof A === "string" && A.length > 0;
  }
  function k06(A) {
    return typeof A === "number" && !Number.isNaN(A);
  }
  function _06(A) {
    return Number.isInteger(A);
  }
  function x06(A, B, Q) {
    return A >= B && A <= Q;
  }
  function v06(A, B) {
    return B.includes(A);
  }
  function b06(A, B, Q) {
    return new Error(`Expected ${B} for ${A} but received ${Q} of type ${typeof Q}`);
  }
  function f06(A, B) {
    B.message = A.message;
    return B;
  }
  yP2.exports = {
    defined: jP2,
    object: M06,
    plainObject: O06,
    fn: R06,
    bool: T06,
    buffer: P06,
    typedArray: S06,
    arrayBuffer: j06,
    string: y06,
    number: k06,
    integer: _06,
    inRange: x06,
    inArray: v06,
    invalidParameterError: b06,
    nativeError: f06
  };
}