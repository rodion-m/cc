async function lXA() {
  try {
    let [A, B, Q, Z, G, Y] = await Promise.all([rr1(), kz1(), iQ1(), eG9(), _z1(), nQ1()]);
    return {
      commitHash: A,
      branchName: B,
      remoteUrl: Q,
      isHeadOnRemote: Z,
      isClean: G,
      worktreeCount: Y
    };
  } catch (A) {
    return null;
  }
}