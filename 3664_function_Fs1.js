function Fs1(A, B, Q) {
  let Z;
  let G;
  let Y;
  let I;
  let W;
  if (B) {
    I = B.offset;
    W = I + B.length;
    Y = I;
    while (Y > 0 && !QQ1(A, Y - 1)) {
      Y--;
    }
    let M = W;
    while (M < A.length && !QQ1(A, M)) {
      M++;
    }
    G = A.substring(Y, M);
    Z = j29(G, Q);
  } else {
    G = A;
    Z = 0;
    Y = 0;
    I = 0;
    W = A.length;
  }
  let J = y29(Q, A);
  let X = l6A.includes(J);
  let F = 0;
  let V = 0;
  let K;
  if (Q.insertSpaces) {
    K = Yz[Q.tabSize || 4] ?? op(Yz[1], Q.tabSize || 4);
  } else {
    K = "\t";
  }
  let H = K === "\t" ? "\t" : " ";
  let z = BQ1(G, false);
  let D = false;
  function C() {
    if (F > 1) {
      return op(J, F) + op(K, Z + V);
    }
    let M = K.length * (Z + V);
    if (!X || M > Xs1[H][J].length) {
      return J + op(K, Z + V);
    }
    if (M <= 0) {
      return J;
    }
    return Xs1[H][J][M];
  }
  function w() {
    let M = z.scan();
    F = 0;
    while (M === 15 || M === 14) {
      if (M === 14 && Q.keepLines) {
        F += 1;
      } else if (M === 14) {
        F = 1;
      }
      M = z.scan();
    }
    D = M === 16 || z.getTokenError() !== 0;
    return M;
  }
  let L = [];
  function N(M, P, _) {
    if (!D && (!B || P < W && _ > I) && A.substring(P, _) !== M) {
      L.push({
        offset: P,
        length: _ - P,
        content: M
      });
    }
  }
  let T = w();
  if (Q.keepLines && F > 0) {
    N(op(J, F), 0, 0);
  }
  if (T !== 17) {
    let M = z.getTokenOffset() + Y;
    let P = K.length * Z < 20 && Q.insertSpaces ? Yz[K.length * Z] : op(K, Z);
    N(P, Y, M);
  }
  while (T !== 17) {
    let M = z.getTokenOffset() + z.getTokenLength() + Y;
    let P = w();
    let _ = "";
    let b = false;
    while (F === 0 && (P === 12 || P === 13)) {
      let l = z.getTokenOffset() + Y;
      N(Yz[1], M, l);
      M = z.getTokenOffset() + z.getTokenLength() + Y;
      b = P === 12;
      _ = b ? C() : "";
      P = w();
    }
    if (P === 2) {
      if (T !== 1) {
        V--;
      }
      if (Q.keepLines && F > 0 || !Q.keepLines && T !== 1) {
        _ = C();
      } else if (Q.keepLines) {
        _ = Yz[1];
      }
    } else if (P === 4) {
      if (T !== 3) {
        V--;
      }
      if (Q.keepLines && F > 0 || !Q.keepLines && T !== 3) {
        _ = C();
      } else if (Q.keepLines) {
        _ = Yz[1];
      }
    } else {
      switch (T) {
        case 3:
        case 1:
          V++;
          if (Q.keepLines && F > 0 || !Q.keepLines) {
            _ = C();
          } else {
            _ = Yz[1];
          }
          break;
        case 5:
          if (Q.keepLines && F > 0 || !Q.keepLines) {
            _ = C();
          } else {
            _ = Yz[1];
          }
          break;
        case 12:
          _ = C();
          break;
        case 13:
          if (F > 0) {
            _ = C();
          } else if (!b) {
            _ = Yz[1];
          }
          break;
        case 6:
          if (Q.keepLines && F > 0) {
            _ = C();
          } else if (!b) {
            _ = Yz[1];
          }
          break;
        case 10:
          if (Q.keepLines && F > 0) {
            _ = C();
          } else if (P === 6 && !b) {
            _ = "";
          }
          break;
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          if (Q.keepLines && F > 0) {
            _ = C();
          } else if ((P === 12 || P === 13) && !b) {
            _ = Yz[1];
          } else if (P !== 5 && P !== 17) {
            D = true;
          }
          break;
        case 16:
          D = true;
          break;
      }
      if (F > 0 && (P === 12 || P === 13)) {
        _ = C();
      }
    }
    if (P === 17) {
      if (Q.keepLines && F > 0) {
        _ = C();
      } else {
        _ = Q.insertFinalNewline ? J : "";
      }
    }
    let j = z.getTokenOffset() + Y;
    N(_, M, j);
    T = P;
  }
  return L;
}