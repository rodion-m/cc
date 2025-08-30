function QL6(A) {
  if (!GH0.test(A)) {
    return false;
  }
  let B = /\$\(cat\s*<<-?\s*(?:'+([A-Za-z_]\w*)'+|\\([A-Za-z_]\w*))/g;
  let Q;
  let Z = [];
  while ((Q = B.exec(A)) !== null) {
    let Y = Q[1] || Q[2];
    if (Y) {
      Z.push({
        start: Q.index,
        delimiter: Y
      });
    }
  }
  if (Z.length === 0) {
    return false;
  }
  for (let {
    start: Y,
    delimiter: I
  } of Z) {
    let W = A.substring(Y);
    let J = I.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!new RegExp(`(?:
|^[^\\n]*
)${J}\\s*\\)`).test(W)) {
      return false;
    }
    let F = new RegExp(`^\\$\\(cat\\s*<<-?\\s*(?:'+${J}'+|\\\\${J})[^\\n]*\\n(?:[\\s\\S]*?\\n)?${J}\\s*\\)`);
    if (!W.match(F)) {
      return false;
    }
  }
  let G = A;
  for (let {
    delimiter: Y
  } of Z) {
    let I = Y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let W = new RegExp(`\\$\\(cat\\s*<<-?\\s*(?:'+${I}'+|\\\\${I})[^\\n]*\\n(?:[\\s\\S]*?\\n)?${I}\\s*\\)`);
    G = G.replace(W, "");
  }
  if (/\$\(/.test(G)) {
    return false;
  }
  if (/`/.test(G)) {
    return false;
  }
  if (/\${/.test(G)) {
    return false;
  }
  return true;
}