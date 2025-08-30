function jj6(A, B) {
  let Q = B;
  let Z = [];
  let G = [...A];
  while (G.length > 0) {
    let Y = G.shift();
    let {
      code: I,
      type: W,
      originalCode: J,
      wordDiff: X,
      matchedLine: F
    } = Y;
    let V = {
      code: I,
      type: W,
      i: Q,
      originalCode: J,
      wordDiff: X,
      matchedLine: F
    };
    switch (W) {
      case "nochange":
        Q++;
        Z.push(V);
        break;
      case "add":
        Q++;
        Z.push(V);
        break;
      case "remove":
        {
          Z.push(V);
          let K = 0;
          while (G[0]?.type === "remove") {
            Q++;
            let H = G.shift();
            let {
              code: z,
              type: D,
              originalCode: C,
              wordDiff: w,
              matchedLine: L
            } = H;
            let N = {
              code: z,
              type: D,
              i: Q,
              originalCode: C,
              wordDiff: w,
              matchedLine: L
            };
            Z.push(N);
            K++;
          }
          Q -= K;
          break;
        }
    }
  }
  return Z;
}