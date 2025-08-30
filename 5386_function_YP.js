function YP(A, B, Q) {
  let Z = VW0.useRef(0);
  let G = VW0.useRef();
  return () => {
    let Y = Date.now();
    if (Y - Z.current <= TP2 && G.current) {
      if (G.current) {
        clearTimeout(G.current);
        G.current = undefined;
      }
      B();
      A(false);
    } else {
      Q?.();
      A(true);
      G.current = setTimeout(() => A(false), TP2);
    }
    Z.current = Y;
  };
}