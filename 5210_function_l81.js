(A, B) => {
  if (B.yogaNode) {
    B.parentNode?.yogaNode?.removeChild(B.yogaNode);
  }
  B.parentNode = undefined;
  let Q = A.childNodes.indexOf(B);
  if (Q >= 0) {
    A.childNodes.splice(Q, 1);
  }
  if (A.nodeName === "ink-text" || A.nodeName === "ink-virtual-text") {
    tO1(A);
  }
}