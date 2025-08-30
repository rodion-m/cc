Gh0 => {
  Object.defineProperty(Gh0, "__esModule", {
    value: true
  });
  var Bh0 = Object.prototype.toString;
  function g5Q(A) {
    switch (Bh0.call(A)) {
      case "[object Error]":
      case "[object Exception]":
      case "[object DOMException]":
        return true;
      default:
        return VF1(A, Error);
    }
  }
  function Ml(A, B) {
    return Bh0.call(A) === `[object ${B}]`;
  }
  function u5Q(A) {
    return Ml(A, "ErrorEvent");
  }
  function m5Q(A) {
    return Ml(A, "DOMError");
  }
  function d5Q(A) {
    return Ml(A, "DOMException");
  }
  function c5Q(A) {
    return Ml(A, "String");
  }
  function Qh0(A) {
    return typeof A === "object" && A !== null && "__sentry_template_string__" in A && "__sentry_template_values__" in A;
  }
  function l5Q(A) {
    return A === null || Qh0(A) || typeof A !== "object" && typeof A !== "function";
  }
  function Zh0(A) {
    return Ml(A, "Object");
  }
  function p5Q(A) {
    return typeof Event !== "undefined" && VF1(A, Event);
  }
  function i5Q(A) {
    return typeof Element !== "undefined" && VF1(A, Element);
  }
  function n5Q(A) {
    return Ml(A, "RegExp");
  }
  function a5Q(A) {
    return Boolean(A && A.then && typeof A.then === "function");
  }
  function s5Q(A) {
    return Zh0(A) && "nativeEvent" in A && "preventDefault" in A && "stopPropagation" in A;
  }
  function r5Q(A) {
    return typeof A === "number" && A !== A;
  }
  function VF1(A, B) {
    try {
      return A instanceof B;
    } catch (Q) {
      return false;
    }
  }
  function o5Q(A) {
    return typeof A === "object" && A !== null && (!!A.__isVue || !!A._isVue);
  }
  Gh0.isDOMError = m5Q;
  Gh0.isDOMException = d5Q;
  Gh0.isElement = i5Q;
  Gh0.isError = g5Q;
  Gh0.isErrorEvent = u5Q;
  Gh0.isEvent = p5Q;
  Gh0.isInstanceOf = VF1;
  Gh0.isNaN = r5Q;
  Gh0.isParameterizedString = Qh0;
  Gh0.isPlainObject = Zh0;
  Gh0.isPrimitive = l5Q;
  Gh0.isRegExp = n5Q;
  Gh0.isString = c5Q;
  Gh0.isSyntheticEvent = s5Q;
  Gh0.isThenable = a5Q;
  Gh0.isVueViewModel = o5Q;
}