(yd5, b_0) => {
  var x2Q = y_0();
  var k_0 = Ym1();
  var x_0;
  try {
    x_0 = [].__proto__ === Array.prototype;
  } catch (A) {
    if (!A || typeof A !== "object" || !("code" in A) || A.code !== "ERR_PROTO_ACCESS") {
      throw A;
    }
  }
  var Fm1 = !!x_0 && k_0 && k_0(Object.prototype, "__proto__");
  var v_0 = Object;
  var __0 = v_0.getPrototypeOf;
  b_0.exports = Fm1 && typeof Fm1.get === "function" ? x2Q([Fm1.get]) : typeof __0 === "function" ? function A(B) {
    return __0(B == null ? B : v_0(B));
  } : false;
}