function Sj6(A, B, Q, Z, G, Y, I) {
  let W = Oj6(A);
  let J = Rj6(W);
  let X = jj6(J, B);
  let F = Math.max(...X.map(({
    i: K
  }) => K), 0);
  let V = Math.max(F.toString().length + 2, 0);
  return X.flatMap(K => {
    let {
      type: H,
      code: z,
      i: D,
      wordDiff: C,
      matchedLine: w
    } = K;
    if (G && H === "nochange") {
      return [];
    }
    if (C && w) {
      let P = Pj6(K, Q, V, Z, Y, I);
      if (P !== null) {
        return P;
      }
    }
    let L = 2;
    let N = Q - V - 1 - L;
    return Ju(z, N, "wrap").split(`
`).map((P, _) => {
      let b = `${H}-${D}-${_}`;
      switch (H) {
        case "add":
          return c4.createElement(O, {
            key: b
          }, c4.createElement(Ty1, {
            i: _ === 0 ? D : undefined,
            width: V,
            hidden: Y
          }), c4.createElement(O, {
            color: I ? "text" : undefined,
            backgroundColor: Z ? "diffAddedDimmed" : "diffAdded",
            dimColor: Z
          }, c4.createElement(O, {
            dimColor: Z
          }, "+ "), P));
        case "remove":
          return c4.createElement(O, {
            key: b
          }, c4.createElement(Ty1, {
            i: _ === 0 ? D : undefined,
            width: V,
            hidden: Y
          }), c4.createElement(O, {
            color: I ? "text" : undefined,
            backgroundColor: Z ? "diffRemovedDimmed" : "diffRemoved",
            dimColor: Z
          }, c4.createElement(O, {
            dimColor: Z
          }, "- "), P));
        case "nochange":
          return c4.createElement(O, {
            key: b
          }, c4.createElement(Ty1, {
            i: _ === 0 ? D : undefined,
            width: V,
            hidden: Y
          }), c4.createElement(O, {
            color: I ? "text" : undefined,
            dimColor: Z
          }, "  ", P));
      }
    });
  });
}