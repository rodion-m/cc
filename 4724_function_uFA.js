function uFA(A, B = {}) {
  let Q = B.entryType || B.type;
  if (Q === "both") {
    Q = Vz.FILE_DIR_TYPE;
  }
  if (Q) {
    B.type = Q;
  }
  if (!A) {
    throw new Error("readdirp: root argument is required. Usage: readdirp(root, options)");
  } else if (typeof A !== "string") {
    throw new TypeError("readdirp: root argument must be a string. Usage: readdirp(root, options)");
  } else if (Q && !vFA.includes(Q)) {
    throw new Error(`readdirp: Invalid type passed. Use one of ${vFA.join(", ")}`);
  }
  B.root = A;
  return new gFA(B);
}