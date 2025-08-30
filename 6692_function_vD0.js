async function vD0(A, B, Q = 500) {
  try {
    return new Promise(Z => {
      let G = l_6({
        host: A,
        port: B,
        timeout: Q
      });
      G.on("connect", () => {
        G.destroy();
        Z(true);
      });
      G.on("error", () => {
        Z(false);
      });
      G.on("timeout", () => {
        G.destroy();
        Z(false);
      });
    });
  } catch (Z) {
    return false;
  }
}