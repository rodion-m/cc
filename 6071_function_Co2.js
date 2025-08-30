function Co2(A, B, Q, Z, G, Y, I, W, J, X, F) {
  if (B === vN6) {
    let V = Z[Q];
    Y.push({
      type: "capture",
      name: V
    });
  } else if (B === bN6) {
    Y.push({
      type: "string",
      value: G[Q]
    });
  } else if (Y.length > 0) {
    if (Y[0].type !== "string") {
      throw new Error("Predicates must begin with a literal value");
    }
    let V = Y[0].value;
    switch (V) {
      case "any-not-eq?":
      case "not-eq?":
      case "any-eq?":
      case "eq?":
        Vo2(Y, A, V, I);
        break;
      case "any-not-match?":
      case "not-match?":
      case "any-match?":
      case "match?":
        Ko2(Y, A, V, I);
        break;
      case "not-any-of?":
      case "any-of?":
        Ho2(Y, A, V, I);
        break;
      case "is?":
      case "is-not?":
        zo2(Y, A, V, X, F);
        break;
      case "set!":
        Do2(Y, A, J);
        break;
      default:
        W[A].push({
          operator: V,
          operands: Y.slice(1)
        });
    }
    Y.length = 0;
  }
}