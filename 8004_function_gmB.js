function gmB(A) {
  let B = V0();
  let Q = B.checkpointingShadowRepos || [];
  let Z = Q.findIndex(G => G.path === A);
  if (Z >= 0 && Q[Z]) {
    Q[Z].lastAccessedTime = Date.now();
  } else {
    Q.push({
      path: A,
      lastAccessedTime: Date.now()
    });
  }
  PA({
    ...B,
    checkpointingShadowRepos: Q
  });
}