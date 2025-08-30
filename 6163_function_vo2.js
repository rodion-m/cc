function vo2(A, B) {
  let Q = A.replace(CV.findPipe, (Y, I, W) => {
    let J = false;
    let X = I;
    while (--X >= 0 && W[X] === "\\") {
      J = !J;
    }
    if (J) {
      return "|";
    } else {
      return " |";
    }
  });
  let Z = Q.split(CV.splitPipe);
  let G = 0;
  if (!Z[0].trim()) {
    Z.shift();
  }
  if (Z.length > 0 && !Z.at(-1)?.trim()) {
    Z.pop();
  }
  if (B) {
    if (Z.length > B) {
      Z.splice(B);
    } else {
      while (Z.length < B) {
        Z.push("");
      }
    }
  }
  for (; G < Z.length; G++) {
    Z[G] = Z[G].trim().replace(CV.slashPipe, "|");
  }
  return Z;
}