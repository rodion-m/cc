(ai8, yl2) => {
  var Xz6 = new TextEncoder();
  var Fz6 = new TextDecoder("utf-8", {
    ignoreBOM: true
  });
  function Vz6(A) {
    return Xz6.encode(A);
  }
  function Kz6(A) {
    return Fz6.decode(A);
  }
  yl2.exports = {
    utf8Encode: Vz6,
    utf8DecodeWithoutBOM: Kz6
  };
}