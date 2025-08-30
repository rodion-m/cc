A => {
  let B = "";
  for (let Q = 0; Q < A.childNodes.length; Q++) {
    let Z = A.childNodes[Q];
    if (Z === undefined) {
      continue;
    }
    let G = "";
    if (Z.nodeName === "#text") {
      G = Z.nodeValue;
    } else {
      if (Z.nodeName === "ink-text" || Z.nodeName === "ink-virtual-text") {
        G = WR2(Z);
      }
      if (G.length > 0 && typeof Z.internal_transform === "function") {
        G = Z.internal_transform(G, Q);
      }
    }
    B += G;
  }
  return B;
}