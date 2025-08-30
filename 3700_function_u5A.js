(A, B) => {
  let Q = B;
  if (A.charAt(Q) !== "[") {
    throw new Error("not in a brace expression");
  }
  let Z = [];
  let G = [];
  let Y = Q + 1;
  let I = false;
  let W = false;
  let J = false;
  let X = false;
  let F = Q;
  let V = "";
  A: while (Y < A.length) {
    let D = A.charAt(Y);
    if ((D === "!" || D === "^") && Y === Q + 1) {
      X = true;
      Y++;
      continue;
    }
    if (D === "]" && I && !J) {
      F = Y + 1;
      break;
    }
    I = true;
    if (D === "\\") {
      if (!J) {
        J = true;
        Y++;
        continue;
      }
    }
    if (D === "[" && !J) {
      for (let [C, [w, L, N]] of Object.entries(xB9)) {
        if (A.startsWith(C, Y)) {
          if (V) {
            return ["$.", false, A.length - Q, true];
          }
          Y += C.length;
          if (N) {
            G.push(w);
          } else {
            Z.push(w);
          }
          W = W || L;
          continue A;
        }
      }
    }
    J = false;
    if (V) {
      if (D > V) {
        Z.push(KQ1(V) + "-" + KQ1(D));
      } else if (D === V) {
        Z.push(KQ1(D));
      }
      V = "";
      Y++;
      continue;
    }
    if (A.startsWith("-]", Y + 1)) {
      Z.push(KQ1(D + "-"));
      Y += 2;
      continue;
    }
    if (A.startsWith("-", Y + 1)) {
      V = D;
      Y += 2;
      continue;
    }
    Z.push(KQ1(D));
    Y++;
  }
  if (F < Y) {
    return ["", false, 0, false];
  }
  if (!Z.length && !G.length) {
    return ["$.", false, A.length - Q, true];
  }
  if (G.length === 0 && Z.length === 1 && /^\\?.$/.test(Z[0]) && !X) {
    let D = Z[0].length === 2 ? Z[0].slice(-1) : Z[0];
    return [vB9(D), false, F - Q, false];
  }
  let K = "[" + (X ? "^" : "") + g5A(Z) + "]";
  let H = "[" + (X ? "" : "^") + g5A(G) + "]";
  return [Z.length && G.length ? "(" + K + "|" + H + ")" : Z.length ? K : H, W, F - Q, true];
}