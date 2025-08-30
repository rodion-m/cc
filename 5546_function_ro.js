function ro(A, B = "Custom item") {
  let Q = A.split(`
`);
  for (let Z of Q) {
    let G = Z.trim();
    if (G) {
      let I = G.match(/^#+\s+(.+)$/)?.[1] ?? G;
      if (I.length > 100) {
        return I.substring(0, 97) + "...";
      } else {
        return I;
      }
    }
  }
  return B;
}