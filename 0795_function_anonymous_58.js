(lc5, Rx0) => {
  Rx0.exports = (A, B = process.argv) => {
    let Q = A.startsWith("-") ? "" : A.length === 1 ? "-" : "--";
    let Z = B.indexOf(Q + A);
    let G = B.indexOf("--");
    return Z !== -1 && (G === -1 || Z < G);
  };
}