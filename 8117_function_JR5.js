function JR5(A = [], B = i9.minMatchCharLength) {
  let Q = [];
  let Z = -1;
  let G = -1;
  let Y = 0;
  for (let I = A.length; Y < I; Y += 1) {
    let W = A[Y];
    if (W && Z === -1) {
      Z = Y;
    } else if (!W && Z !== -1) {
      G = Y - 1;
      if (G - Z + 1 >= B) {
        Q.push([Z, G]);
      }
      Z = -1;
    }
  }
  if (A[Y - 1] && Y - Z >= B) {
    Q.push([Z, Y - 1]);
  }
  return Q;
}