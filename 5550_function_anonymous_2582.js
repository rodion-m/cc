async function (A) {
  let B = Date.now();
  let Q = cW0(iB(), A);
  let Z = cW0(BA(), ".claude", A);
  let G = cW0(zh(), ".claude", A);
  let [Y, I, W] = await Promise.all([lW0(G).then(J => J.map(X => ({
    ...X,
    baseDir: G,
    source: "policySettings"
  }))), lW0(Q).then(J => J.map(X => ({
    ...X,
    baseDir: Q,
    source: "userSettings"
  }))), lW0(Z).then(J => J.map(X => ({
    ...X,
    baseDir: Z,
    source: "projectSettings"
  })))]);
  J1("tengu_dir_search", {
    durationMs: Date.now() - B,
    managedFilesFound: Y.length,
    userFilesFound: I.length,
    projectFilesFound: W.length,
    subdir: A
  });
  return [...Y, ...I, ...W];
}