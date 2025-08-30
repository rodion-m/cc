function* nQ6(A) {
  if (!A) {
    return;
  }
  if (Py2 in A) {
    let {
      values: Z,
      nulls: G
    } = A;
    yield* Z.entries();
    for (let Y of G) {
      yield [Y, null];
    }
    return;
  }
  let B = false;
  let Q;
  if (A instanceof Headers) {
    Q = A.entries();
  } else if (aW0(A)) {
    Q = A;
  } else {
    B = true;
    Q = Object.entries(A ?? {});
  }
  for (let Z of Q) {
    let G = Z[0];
    if (typeof G !== "string") {
      throw new TypeError("expected header name to be a string");
    }
    let Y = aW0(Z[1]) ? Z[1] : [Z[1]];
    let I = false;
    for (let W of Y) {
      if (W === undefined) {
        continue;
      }
      if (B && !I) {
        I = true;
        yield [G, null];
      }
      yield [G, W];
    }
  }
}