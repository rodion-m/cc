async function ldB(A, B = {}) {
  let {
    basePath: Q = BA(),
    maxResults: Z = 10
  } = B;
  let {
    directory: G,
    prefix: Y
  } = _R5(A, Q);
  let I = xR5(G);
  let W = Y.toLowerCase();
  return I.filter(X => X.name.toLowerCase().startsWith(W)).slice(0, Z).map(X => ({
    id: X.path,
    displayText: X.name + "/",
    description: "directory",
    type: "directory"
  }));
}