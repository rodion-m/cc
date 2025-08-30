function so(A) {
  if (A.length === 0) {
    return [];
  }
  let B = [];
  for (let Q of A) {
    if (!Q) {
      continue;
    }
    let Z = "";
    let G = false;
    for (let Y of Q) {
      switch (Y) {
        case "(":
          G = true;
          Z += Y;
          break;
        case ")":
          G = false;
          Z += Y;
          break;
        case ",":
          if (G) {
            Z += Y;
          } else {
            if (Z.trim()) {
              B.push(Z.trim());
            }
            Z = "";
          }
          break;
        case " ":
          if (G) {
            Z += Y;
          } else if (Z.trim()) {
            B.push(Z.trim());
            Z = "";
          }
          break;
        default:
          Z += Y;
      }
    }
    if (Z.trim()) {
      B.push(Z.trim());
    }
  }
  return B;
}