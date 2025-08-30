function JF5(A) {
  let B = /(^|\s)@([^\s]+:[^\s]+)\b/g;
  let Q = A.match(B) || [];
  return [...new Set(Q.map(Z => Z.slice(Z.indexOf("@") + 1)))];
}