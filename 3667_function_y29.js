function y29(A, B) {
  for (let Q = 0; Q < B.length; Q++) {
    let Z = B.charAt(Q);
    if (Z === "\r") {
      if (Q + 1 < B.length && B.charAt(Q + 1) === `
`) {
        return `\r
`;
      }
      return "\r";
    } else if (Z === `
`) {
      return `
`;
    }
  }
  return A && A.eol || `
`;
}