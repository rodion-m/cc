(A, B, Q, Z) => {
  if (!IbQ(B, Q, Z)) {
    return;
  }
  let G = JbQ(Q);
  let Y = setTimeout(() => {
    A("SIGKILL");
  }, G);
  if (Y.unref) {
    Y.unref();
  }
}