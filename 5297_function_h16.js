(A, {
  showCursor: B = false
} = {}) => {
  let Q = 0;
  let Z = "";
  let G = false;
  let Y = I => {
    if (!B && !G) {
      k_.hide();
      G = true;
    }
    let W = `${I}
`;
    if (W === Z) {
      return;
    }
    Z = W;
    A.write(N_.eraseLines(Q) + W);
    Q = W.split(`
`).length;
  };
  Y.clear = () => {
    A.write(N_.eraseLines(Q));
    Z = "";
    Q = 0;
  };
  Y.updateLineCount = I => {
    Q = I.split(`
`).length;
  };
  Y.resetLineCount = () => {
    Q = 0;
  };
  Y.done = () => {
    Z = "";
    Q = 0;
    if (!B) {
      k_.show();
      G = false;
    }
  };
  return Y;
}