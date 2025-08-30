function wVA(A, B = 0, Q, Z) {
  let G = A[A.length - 1];
  let Y = A[0];
  let I = PI9(A);
  let W = new Date(Y.timestamp);
  let J = new Date(G.timestamp);
  let X = Z?.map(F => ({
    id: F.id ?? "unavailable",
    commit: F.commit,
    timestamp: new Date(F.timestamp),
    label: F.label
  }));
  return {
    date: G.timestamp,
    messages: SI9(A),
    fullPath: "n/a",
    value: B,
    created: W,
    modified: J,
    firstPrompt: I,
    messageCount: A.length,
    isSidechain: Y.isSidechain,
    leafUuid: G.uuid,
    summary: Q,
    checkpoints: X,
    gitBranch: G.gitBranch
  };
}