(A, B, Q) => {
  let {
    tag: Z = "form-data-boundary",
    size: G = 25,
    boundary: Y = Z + "-" + i5.generateString(G, sQQ)
  } = Q || {};
  if (!P0.isFormData(A)) {
    throw TypeError("FormData instance required");
  }
  if (Y.length < 1 || Y.length > 70) {
    throw Error("boundary must be 10-70 characters long");
  }
  let I = E21.encode("--" + Y + yj);
  let W = E21.encode("--" + Y + "--" + yj + yj);
  let J = W.byteLength;
  let X = Array.from(A.entries()).map(([V, K]) => {
    let H = new cx0(V, K);
    J += H.size;
    return H;
  });
  J += I.byteLength * X.length;
  J = P0.toFiniteNumber(J);
  let F = {
    "Content-Type": `multipart/form-data; boundary=${Y}`
  };
  if (Number.isFinite(J)) {
    F["Content-Length"] = J;
  }
  if (B) {
    B(F);
  }
  return aQQ.from(async function* () {
    for (let V of X) {
      yield I;
      yield* V.encode();
    }
    yield W;
  }());
}