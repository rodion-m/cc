function WF5(A) {
  let B = /(^|\s)@"([^"]+)"/g;
  let Q = /(^|\s)@([^\s]+)\b/g;
  let Z = [];
  let G = [];
  let Y;
  while ((Y = B.exec(A)) !== null) {
    if (Y[2]) {
      Z.push(Y[2]);
    }
  }
  (A.match(Q) || []).forEach(W => {
    let J = W.slice(W.indexOf("@") + 1);
    if (!J.startsWith("\"")) {
      G.push(J);
    }
  });
  return [...new Set([...Z, ...G])];
}