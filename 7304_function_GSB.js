async function GSB(A, B) {
  let Q = await Promise.all(A.map(Z => ok1(Z, {
    getToolPermissionContext: B,
    tools: A
  })));
  return (await vP([], Q, false)) ?? 0;
}