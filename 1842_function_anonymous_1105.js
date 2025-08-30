(Qw8, M12) => {
  var FI4 = X1("node:assert");
  var {
    URLSerializer: L12
  } = gK();
  var {
    isValidHeaderName: VI4
  } = $z();
  function KI4(A, B, Q = false) {
    let Z = L12(A, Q);
    let G = L12(B, Q);
    return Z === G;
  }
  function HI4(A) {
    FI4(A !== null);
    let B = [];
    for (let Q of A.split(",")) {
      Q = Q.trim();
      if (VI4(Q)) {
        B.push(Q);
      }
    }
    return B;
  }
  M12.exports = {
    urlEquals: KI4,
    getFieldValues: HI4
  };
}