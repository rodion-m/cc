function agB(A) {
  let B = ngB();
  let [Q, Z] = vh1.useState(B.getCurrentState());
  vh1.useEffect(() => {
    if (!A) {
      return;
    }
    let G = ngB();
    let Y = () => Z(G.getCurrentState());
    let I = G.subscribe(Y);
    Z(I);
    return () => {
      G.unsubscribe(Y);
    };
  }, [A]);
  if (A) {
    return Q;
  } else {
    return true;
  }
}