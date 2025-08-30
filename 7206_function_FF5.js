function FF5(A) {
  let B = A.match(/^([^#]+)(?:#L(\d+)(?:-(\d+))?)?$/);
  if (!B) {
    return {
      filename: A
    };
  }
  let [, Q, Z, G] = B;
  let Y = Z ? parseInt(Z, 10) : undefined;
  let I = G ? parseInt(G, 10) : Y;
  return {
    filename: Q ?? A,
    lineStart: Y,
    lineEnd: I
  };
}