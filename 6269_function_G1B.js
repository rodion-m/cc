function G1B(A, B) {
  let Q = Eh(A);
  if (!Q) {
    throw new Error("Invalid notebook path");
  }
  let Z = M1().readFileSync(Q, {
    encoding: "utf-8"
  });
  let G = JSON.parse(Z);
  let Y = G.metadata.language_info?.name ?? "python";
  if (B) {
    let I = G.cells.find(W => W.id === B);
    if (!I) {
      throw new Error(`Cell with ID "${B}" not found in notebook`);
    }
    return [Z1B(I, G.cells.indexOf(I), Y, true)];
  }
  return G.cells.map((I, W) => Z1B(I, W, Y, false));
}