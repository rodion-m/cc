function d_(A) {
  let B = D9();
  let Q = IT1();
  let Z = typeof A === "string" ? {
    display: A,
    pastedContents: {}
  } : A;
  if (Q[0] && pB6(Q[0], Z)) {
    return;
  }
  Q.unshift(Z);
  u8({
    ...B,
    history: Q.slice(0, mB6)
  });
}