function XR5(A, B, Q, {
  location: Z = i9.location,
  distance: G = i9.distance,
  threshold: Y = i9.threshold,
  findAllMatches: I = i9.findAllMatches,
  minMatchCharLength: W = i9.minMatchCharLength,
  includeMatches: J = i9.includeMatches,
  ignoreLocation: X = i9.ignoreLocation
} = {}) {
  if (B.length > cd) {
    throw new Error(oO5(cd));
  }
  let F = B.length;
  let V = A.length;
  let K = Math.max(0, Math.min(Z, V));
  let H = Y;
  let z = K;
  let D = W > 1 || J;
  let C = D ? Array(V) : [];
  let w;
  while ((w = A.indexOf(B, z)) > -1) {
    let _ = Ug1(B, {
      currentLocation: w,
      expectedLocation: K,
      distance: G,
      ignoreLocation: X
    });
    H = Math.min(_, H);
    z = w + F;
    if (D) {
      let b = 0;
      while (b < F) {
        C[w + b] = 1;
        b += 1;
      }
    }
  }
  z = -1;
  let L = [];
  let N = 1;
  let T = F + V;
  let M = 1 << F - 1;
  for (let _ = 0; _ < F; _ += 1) {
    let b = 0;
    let j = T;
    while (b < j) {
      if (Ug1(B, {
        errors: _,
        currentLocation: K + j,
        expectedLocation: K,
        distance: G,
        ignoreLocation: X
      }) <= H) {
        b = j;
      } else {
        T = j;
      }
      j = Math.floor((T - b) / 2 + b);
    }
    T = j;
    let l = Math.max(1, K - j + 1);
    let u = I ? V : Math.min(K + j, V) + F;
    let o = Array(u + 2);
    o[u + 1] = (1 << _) - 1;
    for (let S = u; S >= l; S -= 1) {
      let a = S - 1;
      let W1 = Q[A.charAt(a)];
      if (D) {
        C[a] = +!!W1;
      }
      o[S] = (o[S + 1] << 1 | 1) & W1;
      if (_) {
        o[S] |= (L[S + 1] | L[S]) << 1 | 1 | L[S + 1];
      }
      if (o[S] & M) {
        N = Ug1(B, {
          errors: _,
          currentLocation: a,
          expectedLocation: K,
          distance: G,
          ignoreLocation: X
        });
        if (N <= H) {
          H = N;
          z = a;
          if (z <= K) {
            break;
          }
          l = Math.max(1, K * 2 - z);
        }
      }
    }
    if (Ug1(B, {
      errors: _ + 1,
      currentLocation: K,
      expectedLocation: K,
      distance: G,
      ignoreLocation: X
    }) > H) {
      break;
    }
    L = o;
  }
  let P = {
    isMatch: z >= 0,
    score: Math.max(0.001, N)
  };
  if (D) {
    let _ = JR5(C, W);
    if (!_.length) {
      P.isMatch = false;
    } else if (J) {
      P.indices = _;
    }
  }
  return P;
}