list(A) {
    let {
      ordered: B,
      start: Q
    } = A;
    let Z = "";
    for (let I = 0; I < A.items.length; I++) {
      let W = A.items[I];
      Z += this.listitem(W);
    }
    let G = B ? "ol" : "ul";
    let Y = B && Q !== 1 ? " start=\"" + Q + "\"" : "";
    return `${"<" + G + Y}>
${Z}</${G}>
`;
  }