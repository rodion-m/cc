function XL0(A, B, Q) {
  let Z = s11.useRef(Date.now());
  let [G, Y] = s11.useState(A === "requesting" ? -1 : 10);
  let I = s11.useMemo(() => {
    if (A === "requesting") {
      return 50;
    }
    return 200;
  }, [A]);
  XF(() => {
    if (Q === false) {
      return;
    }
    let W = Date.now() - Z.current;
    let J = Math.floor(W / I);
    let X = B.length;
    let F = X + 20;
    if (A === "requesting") {
      let V = J % F - 10;
      Y(V);
    } else {
      let V = X + 10 - J % F;
      Y(V);
    }
  }, I);
  return G;
}