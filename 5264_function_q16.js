(A, B) => {
  let Q = A.childNodes[0]?.yogaNode;
  if (Q) {
    let Z = Q.getComputedLeft();
    let G = Q.getComputedTop();
    B = `
`.repeat(G) + xI0(B, Z);
  }
  return B;
}