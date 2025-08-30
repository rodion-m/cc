function Jd(A) {
  return new Promise(B => {
    let Q = "";
    let Z = new VV5();
    Z.on("data", Y => {
      Q += Y.toString();
    });
    let G = K5(A, {
      stdout: Z,
      patchConsole: false
    });
    process.nextTick(() => {
      G.unmount();
      B(Q);
    });
  });
}