(A, B, Q) => {
  let Z = Q === "" ? "" : `with ${Q.trim()}() `;
  let G = gvQ.bind(null, Z, B.toString());
  Object.defineProperty(G, "name", mvQ);
  Object.defineProperty(A, "toString", {
    ...uvQ,
    value: G
  });
}