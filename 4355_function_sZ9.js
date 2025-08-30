function sZ9(A, B) {
  let Q = (A.toString().split(".")[1] || "").length;
  let Z = (B.toString().split(".")[1] || "").length;
  let G = Q > Z ? Q : Z;
  let Y = Number.parseInt(A.toFixed(G).replace(".", ""));
  let I = Number.parseInt(B.toFixed(G).replace(".", ""));
  return Y % I / 10 ** G;
}