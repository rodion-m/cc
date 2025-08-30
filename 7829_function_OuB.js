async function OuB(A, B, Q, Z, G, Y) {
  if (A.source === "built-in") {
    throw new Error("Cannot update built-in agents");
  }
  let I = M1();
  let W = lh1(A);
  let J = quB(A.agentType, B, Q, Z, G, Y);
  I.writeFileSync(W, J, {
    encoding: "utf-8",
    flush: true
  });
}