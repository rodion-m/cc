(kd5, m_0) => {
  var h_0 = Wm1();
  var g_0 = Jm1();
  var u_0 = f_0();
  m_0.exports = h_0 ? function A(B) {
    return h_0(B);
  } : g_0 ? function A(B) {
    if (!B || typeof B !== "object" && typeof B !== "function") {
      throw new TypeError("getProto: not an object");
    }
    return g_0(B);
  } : u_0 ? function A(B) {
    return u_0(B);
  } : null;
}