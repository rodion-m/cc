(A, B, Q) => {
  let Z = A + String(B) + String(Q);
  let G = IR2[Z];
  if (G) {
    return G;
  }
  let Y = A;
  if (Q === "wrap") {
    Y = d81(A, B, {
      trim: false,
      hard: true
    });
  }
  if (Q.startsWith("truncate")) {
    let I = "end";
    if (Q === "truncate-middle") {
      I = "middle";
    }
    if (Q === "truncate-start") {
      I = "start";
    }
    Y = zI0(A, B, {
      position: I
    });
  }
  IR2[Z] = Y;
  return Y;
}