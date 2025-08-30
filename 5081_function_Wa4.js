function Wa4(A) {
  return A.sort((B, Q) => {
    let Z = Q.modified.getTime() - B.modified.getTime();
    if (Z !== 0) {
      return Z;
    }
    let G = Q.created.getTime() - B.created.getTime();
    if (G !== 0) {
      return G;
    }
    return B.created.getTime() - Q.created.getTime();
  });
}