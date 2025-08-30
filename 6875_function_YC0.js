function YC0(A, B) {
  return [...A, Object.entries(B).map(([Q, Z]) => `${Q}: ${Z}`).join(`
`)];
}