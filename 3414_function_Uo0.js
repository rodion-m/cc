(A, {
  timeout: B,
  killSignal: Q = "SIGTERM"
}, Z) => {
  if (B === 0 || B === undefined) {
    return Z;
  }
  let G;
  let Y = new Promise((W, J) => {
    G = setTimeout(() => {
      XbQ(A, Q, J);
    }, B);
  });
  let I = Z.finally(() => {
    clearTimeout(G);
  });
  return Promise.race([Y, I]);
}