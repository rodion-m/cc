async function IT0(A, B, Q, Z, G, Y = true, I, W) {
  if (A === "built-in") {
    throw new Error("Cannot save built-in agents");
  }
  HL5(A);
  let J = YT0({
    source: A,
    agentType: B
  });
  let X = M1();
  if (Y && X.existsSync(J)) {
    throw new Error(`Agent file already exists: ${J}`);
  }
  let F = quB(B, Q, Z, G, I, W);
  X.writeFileSync(J, F, {
    encoding: "utf-8",
    flush: true
  });
}