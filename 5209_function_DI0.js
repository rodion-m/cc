(A, B, Q) => {
  if (B.parentNode) {
    l81(B.parentNode, B);
  }
  B.parentNode = A;
  let Z = A.childNodes.indexOf(Q);
  if (Z >= 0) {
    A.childNodes.splice(Z, 0, B);
    if (B.yogaNode) {
      A.yogaNode?.insertChild(B.yogaNode, Z);
    }
    return;
  }
  A.childNodes.push(B);
  if (B.yogaNode) {
    A.yogaNode?.insertChild(B.yogaNode, A.yogaNode.getChildCount());
  }
  if (A.nodeName === "ink-text" || A.nodeName === "ink-virtual-text") {
    tO1(A);
  }
}