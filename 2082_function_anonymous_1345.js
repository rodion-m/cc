(Ky8, HL2) => {
  var ha4 = Iu();
  var ga4 = (A, B) => {
    let Q = ha4(A.trim().replace(/^[=v]+/, ""), B);
    if (Q) {
      return Q.version;
    } else {
      return null;
    }
  };
  HL2.exports = ga4;
}