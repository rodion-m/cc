function zH1(A, B) {
  if (!A) {
    return;
  }
  let Q = A;
  for (let Z of B) {
    if (typeof Z === "string") {
      if (Q.type !== "object" || !Array.isArray(Q.children)) {
        return;
      }
      let G = false;
      for (let Y of Q.children) {
        if (Array.isArray(Y.children) && Y.children[0].value === Z && Y.children.length === 2) {
          Q = Y.children[1];
          G = true;
          break;
        }
      }
      if (!G) {
        return;
      }
    } else {
      let G = Z;
      if (Q.type !== "array" || G < 0 || !Array.isArray(Q.children) || G >= Q.children.length) {
        return;
      }
      Q = Q.children[G];
    }
  }
  return Q;
}