(ni8, jl2) => {
  function xF0(A) {
    return A >= 48 && A <= 57;
  }
  function Sl2(A) {
    return A >= 65 && A <= 90 || A >= 97 && A <= 122;
  }
  function Wz6(A) {
    return Sl2(A) || xF0(A);
  }
  function Jz6(A) {
    return xF0(A) || A >= 65 && A <= 70 || A >= 97 && A <= 102;
  }
  jl2.exports = {
    isASCIIDigit: xF0,
    isASCIIAlpha: Sl2,
    isASCIIAlphanumeric: Wz6,
    isASCIIHex: Jz6
  };
}