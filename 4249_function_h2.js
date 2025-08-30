function h2(A, B) {
  let Q = Ei();
  let Z = kQ1({
    issueData: B,
    data: A.data,
    path: A.path,
    errorMaps: [A.common.contextualErrorMap, A.schemaErrorMap, Q, Q === SR ? undefined : SR].filter(G => G)
  });
  A.common.issues.push(Z);
}