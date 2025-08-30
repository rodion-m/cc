function UR1(A, B) {
  let Q = new Set(B.map(G => G.endCode));
  let Z = new Set(A.map(G => G.code));
  return [...lI0(A.filter(G => !Q.has(G.endCode))), ...B.filter(G => !Z.has(G.code))];
}