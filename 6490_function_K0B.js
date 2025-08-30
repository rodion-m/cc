function K0B(A, B, Q, Z = false) {
  let G = Z ? (I, W, J) => I.replaceAll(W, () => J) : (I, W, J) => I.replace(W, () => J);
  if (Q !== "") {
    return G(A, B, Q);
  }
  if (!B.endsWith(`
`) && A.includes(`${B}
`)) {
    return G(A, `${B}
`, Q);
  } else {
    return G(A, B, Q);
  }
}