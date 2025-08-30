(A, B) => {
  let Q;
  let Z = [];
  while ((Q = A.exec(B)) !== null) {
    Z.push(Q);
  }
  return Z;
}