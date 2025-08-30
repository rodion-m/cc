function NZ(A, B = fB) {
  let Q = t1.getValue(B, "i32");
  B += ZQ;
  if (Q === 0) {
    return null;
  }
  let Z = t1.getValue(B, "i32");
  B += ZQ;
  let G = t1.getValue(B, "i32");
  B += ZQ;
  let Y = t1.getValue(B, "i32");
  B += ZQ;
  let I = t1.getValue(B, "i32");
  return new xN6($x, {
    id: Q,
    tree: A,
    startIndex: Z,
    startPosition: {
      row: G,
      column: Y
    },
    other: I
  });
}