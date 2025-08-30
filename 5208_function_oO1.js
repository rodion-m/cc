(A, B) => {
  if (B.parentNode) {
    l81(B.parentNode, B);
  }
  B.parentNode = A;
  A.childNodes.push(B);
  if (B.yogaNode) {
    A.yogaNode?.insertChild(B.yogaNode, A.yogaNode.getChildCount());
  }
  if (A.nodeName === "ink-text" || A.nodeName === "ink-virtual-text") {
    tO1(A);
  }
}