function FFA(A) {
  let B = A.values;
  let Z = Object.keys(A.values).filter(Y => {
    return typeof B[B[Y]] !== "number";
  }).map(Y => B[Y]);
  let G = Array.from(new Set(Z.map(Y => typeof Y)));
  return {
    type: G.length === 1 ? G[0] === "string" ? "string" : "number" : ["string", "number"],
    enum: Z
  };
}