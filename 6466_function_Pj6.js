function Pj6(A, B, Q, Z, G, Y) {
  let {
    type: I,
    i: W,
    wordDiff: J,
    matchedLine: X,
    originalCode: F
  } = A;
  if (!J || !X) {
    return null;
  }
  let V = I === "remove" ? F : X.originalCode;
  let K = I === "remove" ? X.originalCode : F;
  let H = Tj6(V, K);
  let z = V.length + K.length;
  if (H.filter(b => b.added || b.removed).reduce((b, j) => b + j.value.length, 0) / z > Lj6 || Z) {
    return null;
  }
  let w = I === "add" ? "+" : "-";
  let L = "  ";
  let N = w.length + L.length;
  let T = B - Q - 1 - N;
  let M = [];
  let P = [];
  let _ = 0;
  H.forEach((b, j) => {
    let l = false;
    let u;
    if (I === "add") {
      if (b.added) {
        l = true;
        u = Z ? "diffAddedWordDimmed" : "diffAddedWord";
      } else if (!b.removed) {
        l = true;
      }
    } else if (I === "remove") {
      if (b.removed) {
        l = true;
        u = Z ? "diffRemovedWordDimmed" : "diffRemovedWord";
      } else if (!b.added) {
        l = true;
      }
    }
    if (!l) {
      return;
    }
    Ju(b.value, T, "wrap").split(`
`).forEach((S, a) => {
      if (!S) {
        return;
      }
      if (a > 0 || _ + S.length > T) {
        if (P.length > 0) {
          M.push([...P]);
          P = [];
          _ = 0;
        }
      }
      P.push(c4.createElement(O, {
        key: `part-${j}-${a}`,
        backgroundColor: u,
        color: Y ? "text" : undefined,
        dimColor: Z
      }, S));
      _ += S.length;
    });
  });
  if (P.length > 0) {
    M.push(P);
  }
  return M.map((b, j) => {
    let l = `${I}-${W}-${j}`;
    return c4.createElement(O, {
      key: l
    }, c4.createElement(Ty1, {
      i: j === 0 ? W : undefined,
      width: Q,
      hidden: G
    }), c4.createElement(O, {
      backgroundColor: I === "add" ? Z ? "diffAddedDimmed" : "diffAdded" : Z ? "diffRemovedDimmed" : "diffRemoved"
    }, c4.createElement(O, {
      dimColor: Z
    }, w, L), b));
  });
}