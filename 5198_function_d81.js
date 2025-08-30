function d81(A, B, Q) {
  return String(A).normalize().replaceAll(`\r
`, `
`).split(`
`).map(Z => Tt4(Z, B, Q)).join(`
`);
}