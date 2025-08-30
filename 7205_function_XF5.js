function XF5(A) {
  let B = /(^|\s)@(agent-[a-zA-Z0-9-]+)\b/g;
  let Q = A.match(B) || [];
  return [...new Set(Q.map(Z => Z.slice(Z.indexOf("@") + 1)))];
}